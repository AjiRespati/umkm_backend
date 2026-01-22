import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import logger from '../config/logger.js';

/**
 * Register a new user
 */
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  logger.info(`🧙‍♂️ [AUTH] Register attempt: ${email}`);

  try {
    if (!name || !email || !password) {
      logger.warn('[AUTH] Missing fields in registration');
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      logger.warn(`[AUTH] Registration failed - Email already exists: ${email}`);
      return res.status(400).json({ message: 'Email already registered.' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: 'admin', // default role for first users; adjust later for cashier/owner
    });

    logger.info(`[AUTH] New user registered: ${email} (ID: ${user.id})`);
    return res.status(201).json({ message: 'Registration successful', user });
  } catch (error) {
    logger.error(`[AUTH] Registration error for ${email}: ${error.message}\nStack: ${error.stack}`);
    return res.status(500).json({ message: 'Server error during registration.' });
  }
};

/**
 * Login user
 */
export const login = async (req, res) => {
  const { email, password } = req.body;
  logger.info(`🔑 [AUTH] Login attempt: ${email}`);

  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      logger.warn(`[AUTH] Login failed - No user found for: ${email}`);
      return res.status(404).json({ message: 'User not found.' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      logger.warn(`[AUTH] Invalid password for: ${email}`);
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    logger.info(`[AUTH] Login successful: ${email}`);
    res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    logger.error(`[AUTH] Login error for ${email}: ${error.message}`);
    res.status(500).json({ message: 'Server error during login.' });
  }
};