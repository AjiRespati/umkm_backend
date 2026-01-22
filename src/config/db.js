import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// const sequelize = new Sequelize(process.env.DB_URL, {
//   dialect: 'postgres',
//   logging: false,
// });

const sequelize = new Sequelize("umkm", "ajirespati", null, {
  host: "localhost",
  dialect: "postgres",
  port: 5432,
  logging: false,
});

export default sequelize;