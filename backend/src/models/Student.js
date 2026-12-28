import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, lowercase: true, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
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
