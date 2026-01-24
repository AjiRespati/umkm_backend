import { sequelize, Product, Sale } from '../models/index.js';
import logger from '../config/logger.js';

export const createSale = async (req, res) => {
  const { productId, qty } = req.body;

  if (!productId || !qty || qty <= 0) {
    return res.status(400).json({ message: 'Invalid sale data' });
  }

  const transaction = await sequelize.transaction();

  try {
    // 🔒 Lock product row FOR UPDATE
    const product = await Product.findByPk(productId, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!product) {
      await transaction.rollback();
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.stock < qty) {
      await transaction.rollback();
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // ➖ Deduct stock
    product.stock -= qty;
    await product.save({ transaction });

    // 💰 Create sale
    const sale = await Sale.create(
      {
        product_id: productId,
        qty,
        total: qty * product.price,
        cashier_id: req.user.id,
      },
      { transaction }
    );

    // ✅ Commit everything
    await transaction.commit();

    logger.info(
      `[SALE] Product ${product.name} sold qty=${qty}, remaining=${product.stock}`
    );

    return res.status(201).json(sale);
  } catch (error) {
    await transaction.rollback();
    logger.error(`[SALE] Transaction failed: ${error.message}`);
    return res.status(500).json({ message: 'Failed to record sale' });
  }
};

export const getSales = async (req, res) => {
  try {
    const sales = await Sale.findAll({
      include: [{ model: Product }],
      order: [['createdAt', 'DESC']],
    });
    res.json(sales);
  } catch (error) {
    logger.error(`[SALE] Fetch error: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch sales' });
  }
};