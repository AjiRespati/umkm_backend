import { Sale, Product, sequelize } from '../models/index.js';
import { Op, fn, col } from 'sequelize';
import logger from '../config/logger.js';

export const getDailySales = async (req, res) => {
  try {
    const results = await Sale.findAll({
      attributes: [
        [fn('DATE', col('createdAt')), 'date'],
        [fn('SUM', col('total')), 'total'],
      ],
      where: {
        createdAt: {
          [Op.gte]: sequelize.literal("CURRENT_DATE - INTERVAL '7 days'"),
        },
      },
      group: [fn('DATE', col('createdAt'))],
      order: [[fn('DATE', col('createdAt')), 'ASC']],
      raw: true,
    });

    res.json(results);
  } catch (error) {
    logger.error(`[REPORT] Daily sales error: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch daily sales' });
  }
};

export const getMonthlySales = async (req, res) => {
  try {
    const results = await Sale.findAll({
      attributes: [
        // DATE_TRUNC('month', createdAt) AS month
        [fn('DATE_TRUNC', 'month', col('createdAt')), 'month'],
        // SUM(total) AS total
        [fn('SUM', col('total')), 'total'],
      ],
      group: [fn('DATE_TRUNC', 'month', col('createdAt'))],
      order: [[fn('DATE_TRUNC', 'month', col('createdAt')), 'ASC']],
      raw: true,
    });

    res.json(results);
  } catch (error) {
    logger.error(`[REPORT] Monthly sales error: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch monthly sales' });
  }
};

export const getLowStockProducts = async (req, res) => {
  const threshold = Number(req.query.threshold ?? 5);

  try {
    const products = await Product.findAll({
      where: {
        stock: {
          [Op.lte]: threshold,
        },
      },
      order: [['stock', 'ASC']],
    });

    res.json(products);
  } catch (error) {
    logger.error(`[ALERT] Low stock error: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch low stock products' });
  }
};

export const getLargeTransactions = async (req, res) => {
  const minTotal = Number(req.query.minTotal ?? 100000);

  try {
    const sales = await Sale.findAll({
      where: {
        total: {
          [Op.gte]: minTotal,
        },
      },
      order: [['createdAt', 'DESC']],
      limit: 10,
    });

    res.json(sales);
  } catch (error) {
    logger.error(`[ALERT] Large transaction error: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch large transactions' });
  }
};
