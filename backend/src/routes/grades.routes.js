import { Router } from 'express';
import Grade from '../models/Grade.js';

const router = Router();

// GET all grades (as a { studentId: { subject: score, ... } } map, to match frontend shape)
router.get('/', async (req, res) => {
  try {
    const docs = await Grade.find();
    const map = {};
    docs.forEach((d) => {
      map[d.studentId] = d.subjects;
    });
    res.json(map);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/grades/:studentId  { maths: 88, science: 92, ... }  -> creates or updates
router.put('/:studentId', async (req, res) => {
  try {
    const doc = await Grade.findOneAndUpdate(
      { studentId: req.params.studentId },
      { studentId: req.params.studentId, subjects: req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(doc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
