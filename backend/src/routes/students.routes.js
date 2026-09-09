import { crudRoutes } from '../utils/crudRoutes.js';
import Student from '../models/Student.js';

// lookup by the human-readable "id" field, e.g. STD-1001
export default crudRoutes(Student, 'id');
