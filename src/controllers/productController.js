import { Product } from '../models/index.js';

export const getProducts = async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
};

export const createProduct = async (req, res) => {
  try {
    const { name, stock, price } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const product = await Product.create({ name, stock, price, imageUrl });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, stock, price } = req.body;
  const product = await Product.findByPk(id);
  if (!product) return res.status(404).json({ error: 'Not found' });

  const imageUrl = req.file ? `/uploads/${req.file.filename}` : product.imageUrl;
  await product.update({ name, stock, price, imageUrl });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  await Product.destroy({ where: { id } });
  res.json({ message: 'Product deleted' });
};