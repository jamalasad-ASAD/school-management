import Student from '../models/Student.js';
import { staffRoutes } from '../utils/staffRoutes.js';

export default staffRoutes(Student, 'student', 'id');
