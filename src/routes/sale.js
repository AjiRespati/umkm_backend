import express from 'express';
import { createSale, getSales } from '../controllers/saleController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getSales);
router.post('/', authenticate, authorizeRoles('cashier', 'admin'), createSale);

export default router;