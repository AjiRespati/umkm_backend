import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import logger from './config/logger.js';
import { sequelize } from './models/index.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/product.js';
import saleRoutes from './routes/sale.js';
import reportRoutes from './routes/report.js';
import errorHandler from './middleware/errorHandler.js';
import dashboardRoutes from './routes/dashboard.js';
import exportRoutes from './routes/export.js';
import path from 'path';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Morgan stream → Winston
app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms', {
    stream: {
      write: (message) => logger.info(message.trim()),
    },
  })
);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/sales', saleRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/export', exportRoutes);

// Health check route
app.get('/', (req, res) => res.send('🧙‍♂️ UMKM Backend running smoothly'));

// Error handler
app.use((err, req, res, next) => {
  logger.error(`${err.message} - ${req.method} ${req.originalUrl}`);
  return errorHandler(err, req, res, next);
});

// Start server
const PORT = process.env.PORT || 3000;
sequelize
  .authenticate()
  .then(() => {
    logger.info('✅ Database connected');
    app.listen(PORT, () => logger.info(`🧠 Server running on port ${PORT}`));
  })
  .catch((err) => logger.error(`❌ DB Connection Error: ${err.message}`));