import express from 'express';
import { generateReport } from '../controllers/reportController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.get('/:type', authenticate, authorizeRoles('admin'), generateReport);

export default router;