import { Router } from 'express';

/**
 * Creates a basic REST router (GET all, GET one, POST, PUT, DELETE) for a Mongoose model.
 * @param {mongoose.Model} Model
 * @param {string} lookupField - field to match on for GET one/PUT/DELETE (defaults to Mongo's _id)
 */
export function crudRoutes(Model, lookupField = '_id') {
  const router = Router();

  // GET all
  router.get('/', async (req, res) => {
    try {
      const docs = await Model.find().sort({ createdAt: -1 });
      res.json(docs);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  // GET one
  router.get('/:value', async (req, res) => {
    try {
      const doc = await Model.findOne({ [lookupField]: req.params.value });
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json(doc);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  // POST create
  router.post('/', async (req, res) => {
    try {
      const doc = await Model.create(req.body);
      res.status(201).json(doc);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  });

  // PUT / PATCH update
  const update = async (req, res) => {
    try {
      const doc = await Model.findOneAndUpdate(
        { [lookupField]: req.params.value },
        req.body,
        { new: true, runValidators: true }
      );
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json(doc);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  };
  router.put('/:value', update);
  router.patch('/:value', update);

  // DELETE
  router.delete('/:value', async (req, res) => {
    try {
      const doc = await Model.findOneAndDelete({ [lookupField]: req.params.value });
      if (!doc) return res.status(404).json({ message: 'Not found' });
      res.json({ message: 'Deleted', doc });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });

  return router;
}
