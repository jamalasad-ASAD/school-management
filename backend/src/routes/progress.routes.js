import { Router } from 'express';
import ProgressReport from '../models/ProgressReport.js';

const router = Router();

// GET all progress reports (as a { studentId: {grade, attendance, remarks} } map, to match frontend shape)
router.get('/', async (req, res) => {
  try {
    const docs = await ProgressReport.find();
    const map = {};
    docs.forEach((d) => {
      map[d.studentId] = { grade: d.grade, attendance: d.attendance, remarks: d.remarks };
    });
    res.json(map);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET one student's report
router.get('/:studentId', async (req, res) => {
  try {
    const doc = await ProgressReport.findOne({ studentId: req.params.studentId });
    if (!doc) return res.status(404).json({ message: 'Not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/progress/:studentId  { grade, attendance, remarks }  -> creates or updates
router.put('/:studentId', async (req, res) => {
  try {
    const doc = await ProgressReport.findOneAndUpdate(
      { studentId: req.params.studentId },
      { studentId: req.params.studentId, ...req.body },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(doc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
