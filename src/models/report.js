import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Report = sequelize.define('Report', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  report_type: { 
    type: DataTypes.ENUM('daily', 'monthly'), 
    allowNull: false 
  },
  start_date: { type: DataTypes.DATE, allowNull: false },
  end_date: { type: DataTypes.DATE, allowNull: false },
  total_revenue: { type: DataTypes.FLOAT, allowNull: false },
}, {
  tableName: 'reports',
  timestamps: true
});

export default Report;