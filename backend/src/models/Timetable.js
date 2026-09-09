import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema(
  {
    day: { type: String, required: true },
    p1: { type: String, default: '' },
    p2: { type: String, default: '' },
    p3: { type: String, default: '' },
    p4: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Timetable', timetableSchema);
