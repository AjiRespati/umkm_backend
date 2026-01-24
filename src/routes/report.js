import express from 'express';
import { getDailySales, getMonthlySales, getLowStockProducts, getLargeTransactions } from '../controllers/reportController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.get('/daily-sales', authenticate, authorizeRoles('admin'), getDailySales);
router.get('/monthly-sales', authenticate, getMonthlySales);
router.get('/alerts/low-stock', authenticate, getLowStockProducts);
router.get('/alerts/large-sales', authenticate, getLargeTransactions);

export default router;