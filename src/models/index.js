import sequelize from '../config/db.js';
import User from './user.js';
import Product from './product.js';
import Sale from './sale.js';
import Report from './report.js';

Product.hasMany(Sale, { foreignKey: 'product_id' });
User.hasMany(Sale, { as: 'cashier', foreignKey: 'cashier_id' });

await sequelize.sync({ alter: true });

export { sequelize, User, Product, Sale, Report };