import { Sale, Product } from '../models/index.js';

export const recordSale = async (req, res) => {
  try {
    const { product_id, qty } = req.body;
    const product = await Product.findByPk(product_id);
    if (!product || product.stock < qty)
      return res.status(400).json({ error: 'Insufficient stock' });

    const total = qty * product.price;
    await Sale.create({
      product_id,
      qty,
      total,
      cashier_id: req.user.id,
    });

    product.stock -= qty;
    await product.save();

    res.status(201).json({ message: 'Sale recorded', total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSales = async (req, res) => {
  const sales = await Sale.findAll({ include: ['cashier', 'Product'] });
  res.json(sales);
};