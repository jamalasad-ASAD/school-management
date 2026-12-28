import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, lowercase: true, trim: true, default: '' },
    phone: { type: String, trim: true, default: '' },
    subject: { type: String, default: '' },
    classTeacher: { type: String, default: '' },
    assignedClass: { type: String, default: '' },
    salaryPaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Teacher', teacherSchema);
