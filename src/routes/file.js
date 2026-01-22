import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { fileAccess } from '../middleware/fileAuth.js';
import { downloadFile, listFiles } from '../controllers/fileController.js';

const router = express.Router();

router.get('/:folder', authenticate, listFiles);
router.get('/:folder/:filename', authenticate, fileAccess, downloadFile);

export default router;
