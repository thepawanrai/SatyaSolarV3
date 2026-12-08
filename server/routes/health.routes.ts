import { Router } from 'express';
import type { Request, Response } from 'express';
import { getDbStatus } from '../config/db.ts';
import { serverEnv } from '../config/env.ts';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  const db = getDbStatus();
  res.json({
    ok: true,
    service: 'satya-solar-solution-platform',
    environment: serverEnv.nodeEnv,
    database: {
      configured: db.configured,
      connected: db.connected,
    },
    timestamp: new Date().toISOString(),
  });
});

export default router;
