import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { authenticateToken } from '../middleware/auth.js';
import bcrypt from 'bcryptjs';

const router = express.Router();

// Login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login attempt:', { email, passwordLength: password ? password.length : 0 });

    if (!email || !password) {
      console.log('Missing email or password');
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user by email
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      console.log('User not found for email:', email);
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    console.log('User found:', user._id, user.role);

    // Check if password is hashed or plain text
    let isPasswordValid;
    if (user.password.startsWith('$2')) {
      // Hashed password
      isPasswordValid = await bcrypt.compare(password, user.password);
    } else {
      // Plain text password (for testing)
      isPasswordValid = password === user.password;
    }
    console.log('Password match result:', isPasswordValid);
    if (!isPasswordValid) {
      console.log('Invalid password for user:', user._id);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Optional: check if user is active
    if (user.status && user.status !== 'active') {
      console.log('User status inactive:', user.status);
      return res.status(401).json({ message: 'Account is not active' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    // Prepare user object without password
    const { password: pwd, ...userData } = user.toObject();

    console.log('Login successful for user:', user._id);
    res.json({
      message: 'Login successful',
      token,
      user: userData
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Verify token route
router.get('/verify', authenticateToken, async (req, res) => {
  try {
    res.json({
      message: 'Token is valid',
      user: req.user
    });
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Logout route
router.post('/logout', authenticateToken, async (req, res) => {
  try {
    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
