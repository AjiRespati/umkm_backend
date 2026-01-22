import { User } from '../models/index.js';

await User.create({
  name: 'Admin User',
  email: 'admin@umkm.id',
  password: 'admin123',
  role: 'admin'
});