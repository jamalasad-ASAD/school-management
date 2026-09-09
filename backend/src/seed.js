import 'dotenv/config';
import { connectDB } from './config/db.js';
import mongoose from 'mongoose';

import Account from './models/Account.js';
import Student from './models/Student.js';
import Teacher from './models/Teacher.js';
import Book from './models/Book.js';
import Notice from './models/Notice.js';
import Timetable from './models/Timetable.js';
import ProgressReport from './models/ProgressReport.js';
import Grade from './models/Grade.js';
import Message from './models/Message.js';

async function seed() {
  await connectDB();

  console.log('🌱 Clearing existing data...');
  await Promise.all([
    Account.deleteMany({}),
    Student.deleteMany({}),
    Teacher.deleteMany({}),
    Book.deleteMany({}),
    Notice.deleteMany({}),
    Timetable.deleteMany({}),
    ProgressReport.deleteMany({}),
    Grade.deleteMany({}),
    Message.deleteMany({}),
  ]);

  console.log('🌱 Inserting demo data...');

  await Account.insertMany([
    { name: 'Admin Manager', email: 'admin@edupulse.com', password: 'admin', role: 'admin' },
    { name: 'Prof. Ramesh', email: 'teacher@edupulse.com', password: 'teacher', role: 'teacher' },
    { name: 'Aarav Sharma', email: 'student@edupulse.com', password: 'student', role: 'student' },
    { name: 'Rajesh Sharma', email: 'parent@edupulse.com', password: 'parent', role: 'parent' },
  ]);

  await Student.insertMany([
    { id: 'STD-1001', name: 'Aarav Sharma', class: '10-A', rollNo: '01', attendance: 'Present', feesPaid: true, parent: 'Rajesh Sharma', contact: '+91 9876543210' },
    { id: 'STD-1002', name: 'Ananya Verma', class: '10-A', rollNo: '02', attendance: 'Present', feesPaid: false, parent: 'Suresh Verma', contact: '+91 9876543211' },
    { id: 'STD-1003', name: 'Rohan Gupta', class: '9-A', rollNo: '01', attendance: 'Present', feesPaid: true, parent: 'Alok Gupta', contact: '+91 9876543212' },
  ]);

  await Teacher.insertMany([
    { id: 'TCH-201', name: 'Prof. Ramesh Kumar', subject: 'Mathematics', classTeacher: '10-A' },
    { id: 'TCH-202', name: 'Dr. Sunita Verma', subject: 'Science', classTeacher: '10-B' },
  ]);

  await Book.insertMany([
    { id: 'BK-01', title: 'Advanced Mathematics', subject: 'Maths', total: 45, available: 12 },
    { id: 'BK-02', title: 'Concepts of Physics', subject: 'Physics', total: 30, available: 5 },
  ]);

  await Notice.insertMany([
    { title: 'Mid-Term Examination Dates Announced', date: '2026-09-10', target: 'All Students' },
  ]);

  await Timetable.insertMany([
    { day: 'Mon', p1: 'Maths', p2: 'Physics', p3: 'English', p4: 'Chemistry' },
    { day: 'Tue', p1: 'Science', p2: 'Maths', p3: 'Computer', p4: 'Games' },
  ]);

  await ProgressReport.create({
    studentId: 'STD-1001',
    grade: 'A+',
    attendance: '95%',
    remarks: 'Excellent performance',
  });

  await Grade.create({
    studentId: 'STD-1001',
    subjects: { maths: 88, science: 92, english: 85 },
  });

  await Message.create({
    sender: 'Mr. Ramesh (Teacher)',
    text: 'Aarav is performing well!',
    time: '10:30 AM',
    type: 'received',
  });

  console.log('✅ Seeding complete!');
  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
