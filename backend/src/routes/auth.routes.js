import { Router } from 'express';
import bcrypt from 'bcryptjs';
import Account from '../models/Account.js';

const router = Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

    const account = await Account.findOne({ email: email.toLowerCase().trim() });
    if (!account) return res.status(401).json({ message: 'Invalid email or password' });

    const stored = account.password || '';
    const hashed = /^\$2[aby]\$/.test(stored);
    const valid = hashed ? await bcrypt.compare(password, stored) : stored === password;
    if (!valid) return res.status(401).json({ message: 'Invalid email or password' });

    // Upgrade legacy demo credentials to a password hash after a successful login.
    if (!hashed) {
      account.password = await bcrypt.hash(password, 12);
      await account.save();
    }

    const { password: _password, ...safeAccount } = account.toObject();
    res.json({ message: 'Login successful', account: safeAccount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
