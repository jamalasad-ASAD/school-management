import mongoose from 'mongoose';

export async function connectDB() {
  const uri = 'mongodb+srv://jamalasadbth1_db_user:ppWOB1m6XS5XfjuP@cluster0.ebjjlvg.mongodb.net/edupulse?retryWrites=true&w=majority&appName=Cluster0';

  try {
    await mongoose.connect(uri);
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
}