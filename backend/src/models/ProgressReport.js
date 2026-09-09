import mongoose from 'mongoose';

const progressReportSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true }, // references Student.id
    grade: { type: String, default: '' },
    attendance: { type: String, default: '' },
    remarks: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('ProgressReport', progressReportSchema);
