import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

function createToken(user) {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    notifications: user.notifications !== false,
  };
}

function authResponse(user) {
  const payload = publicUser(user);
  return {
    token: createToken(user),
    user: payload,
    admin: payload,
  };
}

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const signupKey = process.env.ADMIN_SIGNUP_KEY;
  const requestedAdmin = Boolean(signupKey && req.get('x-admin-signup-key') === signupKey);

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await AdminUser.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(409).json({ message: 'An account already exists for this email.' });
  }

  const userCount = await AdminUser.countDocuments();
  const role = requestedAdmin || userCount === 0 ? 'admin' : 'user';

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await AdminUser.create({
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    role,
  });

  res.status(201).json(authResponse(user));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = await AdminUser.findOne({ email: email.trim().toLowerCase() });
  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidPassword) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }

  res.json(authResponse(user));
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: publicUser(req.user), admin: publicUser(req.user) });
});

export const updateMe = asyncHandler(async (req, res) => {
  const { name, email, notifications, currentPassword, newPassword } = req.body;
  const user = await AdminUser.findById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: 'Account not found.' });
  }

  if (name?.trim()) {
    user.name = name.trim();
  }

  if (email?.trim()) {
    const normalizedEmail = email.trim().toLowerCase();
    const taken = await AdminUser.findOne({
      email: normalizedEmail,
      _id: { $ne: user._id },
    });
    if (taken) {
      return res.status(409).json({ message: 'That email is already in use.' });
    }
    user.email = normalizedEmail;
  }

  if (typeof notifications === 'boolean') {
    user.notifications = notifications;
  }

  if (newPassword) {
    if (!currentPassword) {
      return res.status(400).json({ message: 'Current password is required to set a new password.' });
    }

    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 12);
  }

  await user.save();
  res.json({ user: publicUser(user), admin: publicUser(user) });
});
