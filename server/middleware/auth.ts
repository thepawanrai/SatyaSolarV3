import type { NextFunction, Request, Response } from 'express';
import { verifyAdminToken, type AdminJwtPayload } from '../utils/security.ts';
import { AdminUser } from '../models/index.ts';
import { isDbConnected } from '../config/db.ts';

export interface AuthenticatedRequest extends Request {
  adminUser?: AdminJwtPayload;
}

export async function requireAdminAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ ok: false, message: 'Authentication required.' });
    return;
  }

  const token = header.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ ok: false, message: 'Authentication token missing.' });
    return;
  }

  try {
    const decoded = verifyAdminToken(token);

    if (!decoded.isEnvAdmin && isDbConnected()) {
      const dbUser = await AdminUser.findById(decoded.sub).select('isActive role email name').lean();
      if (!dbUser || !(dbUser as { isActive?: boolean }).isActive) {
        res.status(401).json({ ok: false, message: 'Admin account is inactive or no longer exists.' });
        return;
      }
    }

    req.adminUser = decoded;
    next();
  } catch {
    res.status(401).json({ ok: false, message: 'Invalid or expired session. Please log in again.' });
  }
}

export function requireAdminRole(roles: Array<'super_admin' | 'admin' | 'editor'>) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.adminUser || !roles.includes(req.adminUser.role)) {
      res.status(403).json({ ok: false, message: 'Insufficient permissions for this action.' });
      return;
    }
    next();
  };
}
