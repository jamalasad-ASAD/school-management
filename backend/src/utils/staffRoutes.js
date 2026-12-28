import { Router } from 'express';
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import Account from '../models/Account.js';
import { sendLoginCredentials, hasNotificationProvider } from '../services/credentialNotifications.js';

function normalizePhone(value) {
  const compact = String(value || '').replace(/[\\s().-]/g, '');
  let normalized = compact;
  if (/^\\d{10}$/.test(compact)) normalized = `+91${compact}`;
  else if (/^0\\d{10}$/.test(compact)) normalized = `+91${compact.slice(1)}`;
  else if (/^00\\d+$/.test(compact)) normalized = `+${compact.slice(2)}`;
  if (!/^\\+[1-9]\\d{7,14}$/.test(normalized)) {
    throw new Error('Enter a valid mobile number with country code, e.g. +91 9876543210.');
  }
  return normalized;
}

export function staffRoutes(Model, role, lookupField = 'id') {
  const router = Router();

  router.get('/', async (_req, res) => {
    try {
      res.json(await Model.find().sort({ createdAt: -1 }));
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.get('/:value', async (req, res) => {
    try {
      const record = await Model.findOne({ [lookupField]: req.params.value });
      if (!record) return res.status(404).json({ message: 'Not found' });
      res.json(record);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  router.post('/', async (req, res) => {
    let profile;
    let account;
    try {
      const { name, email, phone } = req.body;
      if (!name || !email || !phone) {
        return res.status(400).json({ message: 'Name, email and phone are required to create login credentials.' });
      }
      if (!hasNotificationProvider()) {
        return res.status(503).json({
          message: 'Both email and SMS services must be configured. Add SMTP and Twilio settings to backend .env before creating a login account.',
        });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const normalizedPhone = normalizePhone(phone);
      if (await Account.exists({ email: normalizedEmail })) {
        return res.status(409).json({ message: 'An account with this email already exists.' });
      }

      const temporaryPassword = randomBytes(9).toString('base64url');
      const passwordHash = await bcrypt.hash(temporaryPassword, 12);
      profile = await Model.create({ ...req.body, email: normalizedEmail, phone: normalizedPhone });
      account = await Account.create({
        name: name.trim(),
        email: normalizedEmail,
        password: passwordHash,
        role,
      });

      const notifications = await sendLoginCredentials({
        name: name.trim(),
        email: normalizedEmail,
        phone: normalizedPhone,
        role,
        password: temporaryPassword,
      });

      if (notifications.email !== 'sent' && notifications.sms !== 'sent') {
        await Account.deleteOne({ _id: account._id });
        await Model.deleteOne({ _id: profile._id });
        return res.status(502).json({
          message: 'The account was not created because neither email nor SMS could deliver the login details. Check both notification services and try again.',
          notifications,
        });
      }

      res.status(201).json({
        ...profile.toObject(),
        login: { email: normalizedEmail, role },
        notifications,
      });
    } catch (error) {
      if (account) await Account.deleteOne({ _id: account._id }).catch(() => {});
      if (profile) await Model.deleteOne({ _id: profile._id }).catch(() => {});
      res.status(400).json({ message: error.code === 11000 ? 'This ID or email is already in use.' : error.message });
    }
  });

  const update = async (req, res) => {
    try {
      const updates = { ...req.body };
      const existing = await Model.findOne({ [lookupField]: req.params.value });
      if (!existing) return res.status(404).json({ message: 'Not found' });

      if (updates.email) {
        updates.email = updates.email.trim().toLowerCase();
        const linkedAccount = existing.email
          ? await Account.findOne({ email: existing.email, role })
          : null;
        const duplicateQuery = { email: updates.email, role };
        if (linkedAccount) duplicateQuery._id = { $ne: linkedAccount._id };
        if (await Account.exists(duplicateQuery)) {
          return res.status(409).json({ message: 'An account with this email already exists.' });
        }
        if (linkedAccount) {
          linkedAccount.email = updates.email;
          await linkedAccount.save();
        }
      }
      if (typeof updates.phone === 'string') updates.phone = normalizePhone(updates.phone);

      const record = await Model.findOneAndUpdate(
        { [lookupField]: req.params.value },
        updates,
        { new: true, runValidators: true }
      );
      res.json(record);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  };
  router.put('/:value', update);
  router.patch('/:value', update);

  router.delete('/:value', async (req, res) => {
    try {
      const record = await Model.findOneAndDelete({ [lookupField]: req.params.value });
      if (!record) return res.status(404).json({ message: 'Not found' });
      if (record.email) await Account.deleteOne({ email: record.email, role });
      res.json({ message: 'Deleted', doc: record });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  return router;
}
