import { Router } from 'express';
import bcrypt from 'bcryptjs';
import Account from '../models/Account.js';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    res.json(await Account.find().select('-password').sort({ createdAt: -1 }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Name, email, password and role are required.' });
    }
    const account = await Account.create({
      name,
      email: email.toLowerCase().trim(),
      password: await bcrypt.hash(password, 12),
      role,
    });
    const { password: _password, ...safeAccount } = account.toObject();
    res.status(201).json(safeAccount);
  } catch (error) {
    res.status(400).json({ message: error.code === 11000 ? 'An account with this email already exists.' : error.message });
  }
});

export default router;
