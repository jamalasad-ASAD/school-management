import { crudRoutes } from '../utils/crudRoutes.js';
import Notice from '../models/Notice.js';

export default crudRoutes(Notice, '_id');
