import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // e.g. TCH-201
    name: { type: String, required: true },
    subject: { type: String, default: '' },
    classTeacher: { type: String, default: '' },
    salaryPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Teacher', teacherSchema);
