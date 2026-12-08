import type { NextFunction, Request, Response } from 'express';

export function apiNotFoundHandler(_req: Request, res: Response) {
  res.status(404).json({
    ok: false,
    message: 'API endpoint not found.',
  });
}

export function globalErrorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (
    err.name === 'MongooseError' ||
    err.name === 'MongoNetworkError' ||
    err.message.includes('buffering timed out')
  ) {
    console.warn('[Server] Database offline - returning fallback response:', err.message);
    if (req.method === 'GET') {
      res.json({ ok: true, dbConnected: false, items: [] });
      return;
    }
    res.status(503).json({
      ok: false,
      dbConnected: false,
      message: 'Service temporarily unavailable (database offline).',
    });
    return;
  }

  console.error('[Server Error]', err.message);
  res.status(500).json({
    ok: false,
    message: 'An unexpected server error occurred.',
  });
}
