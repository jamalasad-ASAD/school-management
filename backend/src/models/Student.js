import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // e.g. STD-1001 (kept as string to match frontend)
    name: { type: String, required: true },
    class: { type: String, default: '10-A' },
    rollNo: { type: String, default: '' },
    attendance: { type: String, enum: ['Present', 'Absent'], default: 'Present' },
    feesPaid: { type: Boolean, default: false },
    parent: { type: String, default: '' },
    contact: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Student', studentSchema);
