import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
    exportSalesExcel,
    exportProductsExcel,
} from '../controllers/exportController.js';

const router = express.Router();

router.get('/sales', authenticate, exportSalesExcel);
router.get('/products', authenticate, exportProductsExcel);

export default router;