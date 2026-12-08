import { Router } from 'express';
import type { Request, Response } from 'express';
import type { Model } from 'mongoose';
import { isDbConnected } from '../../config/db.ts';

interface CrudOptions {
  searchFields?: string[];
  filterFields?: string[];
  defaultSort?: Record<string, 1 | -1>;
}

export function createCrudRouter(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  model: Model<any>,
  options: CrudOptions = {},
) {
  const router = Router();
  const { searchFields = [], filterFields = [], defaultSort = { createdAt: -1 } } = options;

  router.get('/', async (req: Request, res: Response) => {
    if (!isDbConnected()) {
      res.status(503).json({ ok: false, message: 'Database not connected.' });
      return;
    }

    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.min(100, Math.max(1, Number(req.query.limit || 25)));
    const q = String(req.query.q || '').trim();
    const query: Record<string, unknown> = {};

    for (const field of filterFields) {
      const val = req.query[field];
      if (typeof val === 'string' && val.trim() && val !== 'All') {
        query[field] = val.trim();
      }
    }

    if (q && searchFields.length > 0) {
      query.$or = searchFields.map((f) => ({ [f]: { $regex: q, $options: 'i' } }));
    }

    const [items, total] = await Promise.all([
      model
        .find(query)
        .sort(defaultSort)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      model.countDocuments(query),
    ]);

    res.json({ ok: true, items, total, page, totalPages: Math.ceil(total / limit) });
  });

  router.post('/', async (req: Request, res: Response) => {
    if (!isDbConnected()) {
      res.status(503).json({ ok: false, message: 'Database not connected.' });
      return;
    }
    try {
      const created = await model.create(req.body);
      res.status(201).json({ ok: true, item: created });
    } catch (err) {
      res.status(400).json({
        ok: false,
        message: err instanceof Error ? err.message : 'Invalid payload.',
      });
    }
  });

  router.put('/:id', async (req: Request, res: Response) => {
    if (!isDbConnected()) {
      res.status(503).json({ ok: false, message: 'Database not connected.' });
      return;
    }
    try {
      const updated = await model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        res.status(404).json({ ok: false, message: 'Record not found.' });
        return;
      }
      res.json({ ok: true, item: updated });
    } catch (err) {
      res.status(400).json({
        ok: false,
        message: err instanceof Error ? err.message : 'Failed to update record.',
      });
    }
  });

  router.patch('/:id', async (req: Request, res: Response) => {
    if (!isDbConnected()) {
      res.status(503).json({ ok: false, message: 'Database not connected.' });
      return;
    }
    try {
      const updated = await model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!updated) {
        res.status(404).json({ ok: false, message: 'Record not found.' });
        return;
      }
      res.json({ ok: true, item: updated });
    } catch (err) {
      res.status(400).json({
        ok: false,
        message: err instanceof Error ? err.message : 'Failed to update record.',
      });
    }
  });

  router.delete('/:id', async (req: Request, res: Response) => {
    if (!isDbConnected()) {
      res.status(503).json({ ok: false, message: 'Database not connected.' });
      return;
    }
    const deleted = await model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ ok: false, message: 'Record not found.' });
      return;
    }
    res.json({ ok: true, message: 'Deleted successfully.' });
  });

  return router;
}
