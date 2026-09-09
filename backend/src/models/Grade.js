import mongoose from 'mongoose';

const gradeSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true }, // references Student.id
    subjects: { type: mongoose.Schema.Types.Mixed, default: {} }, // e.g. { maths: 88, science: 92 }
  },
  { timestamps: true }
);

export default mongoose.model('Grade', gradeSchema);
