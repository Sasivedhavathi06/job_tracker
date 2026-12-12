import { Router } from 'express';
import Application from '../models/Application.js';

const router = Router();
const FIELDS = ['company', 'role', 'status', 'appliedOn', 'notes'];

// Accept only known fields from the client
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ message: 'Application not found' });

// Escape user input before using it in a regular expression
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status) filter.status = String(status);
  if (search) {
    const regex = new RegExp(escapeRegex(String(search)), 'i');
    filter.$or = [{ company: regex }, { role: regex }];
  }
  res.json(await Application.find(filter).sort({ appliedOn: -1, createdAt: -1 }));
});

router.post('/', async (req, res) => {
  res.status(201).json(await Application.create(pick(req.body)));
});

router.put('/:id', async (req, res) => {
  const updated = await Application.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  return updated ? res.json(updated) : notFound(res);
});

router.delete('/:id', async (req, res) => {
  const deleted = await Application.findByIdAndDelete(req.params.id);
  return deleted ? res.status(204).end() : notFound(res);
});

export default router;
