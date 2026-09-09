import mongoose from 'mongoose';

// NOTE: Kept simple as requested — password is stored as plain text, no hashing/JWT.
// For a real production app, this should use bcrypt + JWT sessions.
const accountSchema = new mongoose.Schema(
  {
    name: { type: String, default: '' },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'teacher', 'student', 'parent'], required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Account', accountSchema);
