import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import Product from './product.js';
import User from './user.js';

const Sale = sequelize.define('Sale', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  qty: { type: DataTypes.INTEGER, allowNull: false },
  total: { type: DataTypes.FLOAT, allowNull: false },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: 'sales',
  timestamps: true
});

Sale.belongsTo(Product, { foreignKey: 'product_id' });
Sale.belongsTo(User, { as: 'cashier', foreignKey: 'cashier_id' });

export default Sale;