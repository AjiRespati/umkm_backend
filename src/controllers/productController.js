import { Product } from '../models/index.js';
import logger from '../config/logger.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({ order: [['createdAt', 'DESC']] });
    logger.info(`[PRODUCT] Fetched ${products.length} items`);
    return res.json(products);
  } catch (error) {
    logger.error(`[PRODUCT] Fetch error: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, stock } = req.body;

    const imageUrl = req.file
      ? `/uploads/products/${req.file.filename}`
      : null;

    const product = await Product.create({
      name,
      price,
      stock,
      imageUrl,
    });

    logger.info(`[PRODUCT] Created with image: ${product.name}`);
    res.status(201).json(product);
  } catch (error) {
    logger.error(`[PRODUCT] Create error: ${error.message}`);
    res.status(500).json({ message: 'Failed to create product' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, stock } = req.body;

    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Not found' });

    const imageUrl = req.file
      ? `/uploads/products/${req.file.filename}`
      : product.imageUrl;

    await product.update({
      name,
      price,
      stock,
      imageUrl,
    });

    logger.info(`[PRODUCT] Updated: ${product.name}`);
    res.json(product);
  } catch (error) {
    logger.error(`[PRODUCT] Update error: ${error.message}`);
    res.status(500).json({ message: 'Failed to update product' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Not found' });

    await product.destroy();
    logger.info(`[PRODUCT] Deleted ID: ${id}`);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    logger.error(`[PRODUCT] Delete error: ${error.message}`);
    res.status(500).json({ message: 'Failed to delete product' });
  }
};