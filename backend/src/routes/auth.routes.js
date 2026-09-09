import { Router } from 'express';
import Account from '../models/Account.js';

const router = Router();

// POST /api/auth/login  { email, password }
// Kept intentionally simple (plain-text password compare, no JWT) as requested.
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const account = await Account.findOne({ email: email.toLowerCase().trim() });

    if (!account || account.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Don't send the password back
    const { password: _pw, ...safeAccount } = account.toObject();
    res.json({ message: 'Login successful', account: safeAccount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
