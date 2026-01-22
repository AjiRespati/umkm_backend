import express from 'express';
import { sequelize } from './models/index.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(express.json());

sequelize.authenticate()
  .then(() => console.log('✅ Database connected'))
  .catch(err => console.error('❌ DB Error:', err));

app.get('/', (req, res) => res.send('UMKM Backend API running'));

app.listen(process.env.PORT || 4000, () =>
  console.log(`Server running on port ${process.env.PORT || 3000}`)
);