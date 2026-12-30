import BenchResource from '../models/BenchResource.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

// @desc    Get all active bench resources (Public)
// @route   GET /api/bench-resources/public
export const getPublicBenchResources = asyncHandler(async (_req, res) => {
  const resources = await BenchResource.find({ isActive: true }).sort({
    sortOrder: 1,
    createdAt: -1,
  });
  res.json(resources);
});

// @desc    Get all bench resources including inactive (Admin)
// @route   GET /api/bench-resources/admin
export const getAdminBenchResources = asyncHandler(async (_req, res) => {
  const resources = await BenchResource.find().sort({
    sortOrder: 1,
    createdAt: -1,
  });
  res.json(resources);
});

// @desc    Create new bench resource
// @route   POST /api/bench-resources
export const createBenchResource = asyncHandler(async (req, res) => {
  const {
    role,
    experience,
    techStack,
    monthlyRate,
    availability,
    isActive,
    sortOrder,
  } = req.body;

  if (!role || experience === undefined || !monthlyRate) {
    return res.status(400).json({ message: 'Role, experience, and monthly rate are required.' });
  }

  const resource = await BenchResource.create({
    role: role.trim(),
    experience: Number(experience),
    techStack: Array.isArray(techStack) ? techStack : [techStack],
    monthlyRate: monthlyRate.trim(),
    availability: availability || 'Immediate',
    isActive: isActive !== undefined ? Boolean(isActive) : true,
    sortOrder: Number(sortOrder) || 0,
  });

  res.status(201).json(resource);
});

// @desc    Update bench resource
// @route   PUT /api/bench-resources/:id
export const updateBenchResource = asyncHandler(async (req, res) => {
  const resource = await BenchResource.findById(req.params.id);

  if (!resource) {
    return res.status(404).json({ message: 'Bench resource not found' });
  }

  const {
    role,
    experience,
    techStack,
    monthlyRate,
    availability,
    isActive,
    sortOrder,
  } = req.body;

  if (role !== undefined) resource.role = role.trim();
  if (experience !== undefined) resource.experience = Number(experience);
  if (techStack !== undefined) {
    resource.techStack = Array.isArray(techStack) ? techStack : [techStack];
  }
  if (monthlyRate !== undefined) resource.monthlyRate = monthlyRate.trim();
  if (availability !== undefined) resource.availability = availability;
  if (isActive !== undefined) resource.isActive = Boolean(isActive);
  if (sortOrder !== undefined) resource.sortOrder = Number(sortOrder);

  const updated = await resource.save();
  res.json(updated);
});

// @desc    Delete bench resource
// @route   DELETE /api/bench-resources/:id
export const deleteBenchResource = asyncHandler(async (req, res) => {
  const resource = await BenchResource.findByIdAndDelete(req.params.id);

  if (!resource) {
    return res.status(404).json({ message: 'Bench resource not found' });
  }

  res.json({ message: 'Resource deleted successfully' });
});