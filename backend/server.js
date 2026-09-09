import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { connectDB } from './src/config/db.js';

import authRoutes from './src/routes/auth.routes.js';
import accountsRoutes from './src/routes/accounts.routes.js';
import studentsRoutes from './src/routes/students.routes.js';
import teachersRoutes from './src/routes/teachers.routes.js';
import booksRoutes from './src/routes/books.routes.js';
import noticesRoutes from './src/routes/notices.routes.js';
import timetableRoutes from './src/routes/timetable.routes.js';
import borrowedBooksRoutes from './src/routes/borrowedBooks.routes.js';
import progressRoutes from './src/routes/progress.routes.js';
import gradesRoutes from './src/routes/grades.routes.js';
import messagesRoutes from './src/routes/messages.routes.js';

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/accounts', accountsRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/teachers', teachersRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/notices', noticesRoutes);
app.use('/api/timetable', timetableRoutes);
app.use('/api/borrowed-books', borrowedBooksRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/grades', gradesRoutes);
app.use('/api/messages', messagesRoutes);

// 404 handler
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 EduPulse backend running on http://localhost:${PORT}`);
  });
});
