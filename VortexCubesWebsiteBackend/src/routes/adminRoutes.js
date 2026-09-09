import express from 'express';
import {
  createCareer,
  createProject,
  deleteCareer,
  deleteMessage,
  deleteProject,
  getDashboard,
  listCareers,
  listMessages,
  listProjects,
  updateCareer,
  updateMessage,
  updateProject,
  listServices,
  createService,
  updateService,
  deleteService,
} from '../controllers/adminController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { projectUpload } from '../middleware/upload.js';

const router = express.Router();

/* ================= PUBLIC ROUTES ================= */
// Yeh routes bina token/login ke access honge taaki website par show ho sakein
router.get('/projects', listProjects);
router.get('/careers', listCareers);
router.get('/services', listServices); // <--- Moved here so public website users can fetch services without 401 Unauthorized

/* ================= ADMIN PROTECTED ================= */
router.use(requireAdmin);

router.get('/dashboard', getDashboard);

router.post('/admin/projects', projectUpload, createProject);
router.put('/admin/projects/:id', projectUpload, updateProject);
router.delete('/admin/projects/:id', deleteProject);

router.post('/careers', createCareer);
router.put('/careers/:id', updateCareer);
router.delete('/careers/:id', deleteCareer);

router.get('/messages', listMessages);
router.patch('/messages/:id', updateMessage);
router.delete('/messages/:id', deleteMessage);
 
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

export default router;