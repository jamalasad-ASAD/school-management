import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    priority: { type: String, default: 'Low' },
    targetAudience: { type: String, default: 'All' },
    date: { type: String, default: () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) },
    expiryDate: { type: String, default: null },
  },
  { timestamps: true }
);

export default mongoose.model('Notice', noticeSchema);
