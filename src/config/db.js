import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// const sequelize = new Sequelize(process.env.DB_URL, {
//   dialect: 'postgres',
//   logging: false,
// });

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS | null, {
  host: process.env.DB_HOST,
  dialect: "postgres",
  timezone: '+00:00', // 🧭 Force UTC for all timestamps
  dialectOptions: {
    useUTC: true, // for reading from database
    dateStrings: false,
  },
  port: process.env.DB_PORT,
  logging: false,
});

export default sequelize;