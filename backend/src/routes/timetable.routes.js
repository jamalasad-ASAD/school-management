import { crudRoutes } from '../utils/crudRoutes.js';
import Timetable from '../models/Timetable.js';

export default crudRoutes(Timetable, '_id');
