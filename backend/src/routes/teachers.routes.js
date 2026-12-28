import Teacher from '../models/Teacher.js';
import { staffRoutes } from '../utils/staffRoutes.js';

export default staffRoutes(Teacher, 'teacher', 'id');
