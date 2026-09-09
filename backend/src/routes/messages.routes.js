import { crudRoutes } from '../utils/crudRoutes.js';
import Message from '../models/Message.js';

export default crudRoutes(Message, '_id');
