import express from 'express';
import { createPublicMessage } from '../controllers/adminController.js';

const router = express.Router();

router.post('/messages', createPublicMessage);

export default router;
