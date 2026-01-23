import { Product, Sale } from '../models/index.js';
import { Sequelize, Op } from 'sequelize';
import logger from '../config/logger.js';

export const getDashboardSummary = async (req, res) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const [productCount, salesToday, totalRevenue] = await Promise.all([
      Product.count(),
      Sale.count({
        where: {
          createdAt: {
            [Op.between]: [startOfDay, endOfDay],
          },
        },
      }),
      Sale.sum('total'),
    ]);

    const summary = {
      totalProducts: productCount,
      totalSalesToday: salesToday,
      totalRevenue: totalRevenue || 0,
    };

    logger.info(`[DASHBOARD] Summary retrieved: ${JSON.stringify(summary)}`);
    return res.json(summary);
  } catch (error) {
    logger.error(`[DASHBOARD] Error: ${error.message}`);
    return res.status(500).json({ message: 'Failed to fetch dashboard summary.' });
  }
};