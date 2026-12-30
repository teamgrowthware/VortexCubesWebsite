import express from 'express';
import {
  getPublicBenchResources,
  getAdminBenchResources,
  createBenchResource,
  updateBenchResource,
  deleteBenchResource,
} from '../controllers/benchResourceController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route
router.get('/public', getPublicBenchResources);

// Admin authenticated routes
router.get('/admin', requireAdmin, getAdminBenchResources);
router.post('/', requireAdmin, createBenchResource);
router.put('/:id', requireAdmin, updateBenchResource);
router.delete('/:id', requireAdmin, deleteBenchResource);

export default router;