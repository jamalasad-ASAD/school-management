import { crudRoutes } from '../utils/crudRoutes.js';
import Book from '../models/Book.js';

export default crudRoutes(Book, 'id');
