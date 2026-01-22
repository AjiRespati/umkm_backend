import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import bcrypt from 'bcryptjs';

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: {
    type: DataTypes.ENUM('admin', 'cashier'),
    defaultValue: 'cashier'
  },
}, {
  tableName: 'users',
  timestamps: true
});

User.prototype.validPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

export default User;