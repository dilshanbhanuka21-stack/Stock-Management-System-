const jwt = require('jsonwebtoken');
const { User, Log } = require('../models');
const logger = require('../config/logger');

const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
};

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      logger.warn('Registration failed: Email already exists', { email });
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Only allow setting ADMIN role during first registration or if admin creates
    const userRole = role === 'ADMIN' && req.user?.role === 'ADMIN' ? 'ADMIN' : 'USER';

    const user = await User.create({
      name,
      email,
      password_hash: password, // Will be hashed by beforeCreate hook
      role: userRole
    });

    const token = generateToken(user.id);

    logger.info('User registered successfully', { userId: user.id, email: user.email });

    await Log.create({
      user_id: user.id,
      action: 'USER_REGISTERED',
      level: 'info',
      message: `User ${user.email} registered with role ${user.role}`
    });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    logger.error('Registration error', { error: error.message, stack: error.stack });
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      logger.warn('Login failed: User not found', { email });
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      logger.warn('Login failed: Invalid password', { email });
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user.id);

    logger.info('User logged in successfully', { userId: user.id, email: user.email });

    await Log.create({
      user_id: user.id,
      action: 'USER_LOGIN',
      level: 'info',
      message: `User ${user.email} logged in`
    });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    logger.error('Login error', { error: error.message, stack: error.stack });
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
};

module.exports = {
  register,
  login
};
