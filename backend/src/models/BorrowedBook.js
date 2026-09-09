import mongoose from 'mongoose';

const borrowedBookSchema = new mongoose.Schema(
  {
    bookId: { type: String, required: true }, // references Book.id
    studentId: { type: String, default: 'STD-1001' }, // references Student.id
    title: { type: String, required: true },
    dueDate: { type: String, default: '30 Days' },
  },
  { timestamps: true }
);

export default mongoose.model('BorrowedBook', borrowedBookSchema);
