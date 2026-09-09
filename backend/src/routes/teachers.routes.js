import { crudRoutes } from '../utils/crudRoutes.js';
import Teacher from '../models/Teacher.js';

export default crudRoutes(Teacher, 'id');
