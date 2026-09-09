import { Router } from 'express';
import BorrowedBook from '../models/BorrowedBook.js';
import Book from '../models/Book.js';

const router = Router();

// GET all currently borrowed books
router.get('/', async (req, res) => {
  try {
    const docs = await BorrowedBook.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/borrowed-books/borrow  { bookId, studentId }
// Creates a borrow record AND decrements the book's available count.
router.post('/borrow', async (req, res) => {
  try {
    const { bookId, studentId = 'STD-1001' } = req.body;
    const book = await Book.findOne({ id: bookId });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.available <= 0) return res.status(400).json({ message: 'No copies available' });

    book.available -= 1;
    await book.save();

    const borrowed = await BorrowedBook.create({
      bookId: book.id,
      studentId,
      title: book.title,
      dueDate: '30 Days',
    });

    res.status(201).json({ borrowed, book });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST /api/borrowed-books/return  { bookId, studentId }
// Removes the borrow record AND increments the book's available count.
router.post('/return', async (req, res) => {
  try {
    const { bookId, studentId = 'STD-1001' } = req.body;

    const borrowed = await BorrowedBook.findOneAndDelete({ bookId, studentId });
    if (!borrowed) return res.status(404).json({ message: 'Borrow record not found' });

    const book = await Book.findOneAndUpdate(
      { id: bookId },
      { $inc: { available: 1 } },
      { new: true }
    );

    res.json({ message: 'Book returned', book });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
