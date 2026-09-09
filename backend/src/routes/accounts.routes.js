import { crudRoutes } from '../utils/crudRoutes.js';
import Account from '../models/Account.js';

// lookup by Mongo _id (frontend account.id can just be the _id)
export default crudRoutes(Account, '_id');
