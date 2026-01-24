import express from 'express';
import multer from 'multer';
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', authenticate, getAllProducts);
router.post('/', authenticate, authorizeRoles('admin'), upload.single('image'), createProduct);
router.put('/:id', authenticate, authorizeRoles('admin'), upload.single('image'), updateProduct);
router.delete('/:id', authenticate, authorizeRoles('admin'), deleteProduct);

export default router;