import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true }, // e.g. BK-01
    title: { type: String, required: true },
    subject: { type: String, default: '' },
    total: { type: Number, default: 0 },
    available: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Book', bookSchema);
