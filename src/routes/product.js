import express from 'express';
import multer from 'multer';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', authenticate, getProducts);
router.post('/', authenticate, authorizeRoles('admin'), upload.single('image'), createProduct);
router.put('/:id', authenticate, authorizeRoles('admin'), upload.single('image'), updateProduct);
router.delete('/:id', authenticate, authorizeRoles('admin'), deleteProduct);

export default router;