import mongoose from 'mongoose';

// Passwords are stored as bcrypt hashes by the account and authentication routes.
// Authentication tokens/sessions can be added separately when the app adopts session-based auth.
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
