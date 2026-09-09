import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';
import { asyncHandler } from './asyncHandler.js';

function getToken(req) {
  const authHeader = req.headers.authorization || '';
  return authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
}

function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

async function loadUser(req) {
  const token = getToken(req);
  if (!token) {
    throw httpError(401, 'Authentication token is required.');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await AdminUser.findById(decoded.id).select('-passwordHash');
    if (!user) {
      throw httpError(401, 'Account no longer exists.');
    }
    return user;
  } catch (error) {
    if (error.statusCode) throw error;
    throw httpError(401, 'Invalid or expired token.');
  }
}

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const user = await loadUser(req);
  req.user = user;
  req.admin = user;
  next();
});

export const requireAdmin = asyncHandler(async (req, res, next) => {
  const user = await loadUser(req);
  req.user = user;
  req.admin = user;
  if (user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required.' });
  }
  next();
});

// Alias to maintain compatibility across routes
export const protect = requireAuth;