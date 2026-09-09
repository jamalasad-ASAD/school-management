import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    sender: { type: String, required: true },
    text: { type: String, required: true },
    time: { type: String, default: '' },
    type: { type: String, enum: ['sent', 'received'], default: 'sent' },
  },
  { timestamps: true }
);

export default mongoose.model('Message', messageSchema);
