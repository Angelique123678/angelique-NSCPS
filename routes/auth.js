import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { validate, registerValidation, loginValidation } from '../middleware/validate.js';

const router = express.Router();

router.post('/register', validate(registerValidation), async (req, res) => {
  try {
    const { fullname, phone, password, role } = req.body;
    const existingUser = await User.findByEmail(email);
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    const userId = await User.create({ fullname, phone, password, role });
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.status(201).json({ message: 'User registered successfully', token, user: { userId, fullname, role } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', validate(loginValidation), async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user || !(await User.verifyPassword(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token, user: { userId: user.userId, fullName: user.fullName, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;