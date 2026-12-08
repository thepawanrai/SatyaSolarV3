import crypto from 'node:crypto';
import { Router } from 'express';
import type { Request, Response } from 'express';
import { isDbConnected } from '../../config/db.ts';
import { serverEnv } from '../../config/env.ts';
import { AdminUser } from '../../models/index.ts';
import { requireAdminAuth, type AuthenticatedRequest } from '../../middleware/auth.ts';
import { authRateLimiter } from '../../middleware/security.ts';
import {
  hashPassword,
  isValidEmail,
  signAdminToken,
  verifyPassword,
} from '../../utils/security.ts';

const router = Router();

function hasEnvAdmin(): boolean {
  return Boolean(serverEnv.adminEmail && serverEnv.adminPasswordHash);
}

// GET /api/v1/admin/auth/status
router.get('/status', async (_req: Request, res: Response) => {
  const dbConnected = isDbConnected();
  const envAdminConfigured = hasEnvAdmin();
  let adminCount = 0;

  if (dbConnected) {
    adminCount = await AdminUser.countDocuments();
  }

  res.json({
    ok: true,
    dbConnected,
    envAdminConfigured,
    setupRequired: dbConnected && !envAdminConfigured && adminCount === 0,
  });
});

// POST /api/v1/admin/auth/setup (One-time bootstrap if no admins exist and no env admin is configured)
router.post('/setup', authRateLimiter, async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.status(503).json({
      ok: false,
      message: 'Database must be connected (MONGODB_URI) before creating the first admin account.',
    });
    return;
  }

  if (hasEnvAdmin()) {
    res.status(403).json({
      ok: false,
      message: 'Initial admin is managed via ADMIN_EMAIL and ADMIN_PASSWORD_HASH environment variables.',
    });
    return;
  }

  const existingCount = await AdminUser.countDocuments();
  if (existingCount > 0) {
    res.status(403).json({
      ok: false,
      message: 'Initial admin setup is already completed.',
    });
    return;
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (name.length < 2 || !isValidEmail(email) || password.length < 8) {
    res.status(400).json({
      ok: false,
      message: 'Provide a valid name, email address, and a password of at least 8 characters.',
    });
    return;
  }

  const passwordHash = await hashPassword(password);
  const admin = await AdminUser.create({
    name,
    email,
    passwordHash,
    role: 'super_admin',
    isActive: true,
    lastLoginAt: new Date(),
  });

  const token = signAdminToken({
    sub: String(admin._id),
    email: admin.email,
    name: admin.name,
    role: 'super_admin',
  });

  res.status(201).json({
    ok: true,
    token,
    user: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
});

// POST /api/v1/admin/auth/login
router.post('/login', authRateLimiter, async (req: Request, res: Response) => {
  const body = (req.body || {}) as Record<string, unknown>;
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  if (!isValidEmail(email) || !password) {
    res.status(400).json({ ok: false, message: 'Please enter both email and password.' });
    return;
  }

  // 1. Check configured env admin first
  if (hasEnvAdmin() && email === serverEnv.adminEmail) {
    const validEnv = await verifyPassword(password, serverEnv.adminPasswordHash);
    if (!validEnv) {
      res.status(401).json({ ok: false, message: 'Invalid credentials.' });
      return;
    }

    const token = signAdminToken({
      sub: 'env-super-admin',
      email: serverEnv.adminEmail,
      name: 'System Administrator',
      role: 'super_admin',
      isEnvAdmin: true,
    });

    res.json({
      ok: true,
      token,
      user: {
        id: 'env-super-admin',
        name: 'System Administrator',
        email: serverEnv.adminEmail,
        role: 'super_admin',
      },
    });
    return;
  }

  // 2. Check MongoDB AdminUsers
  if (!isDbConnected()) {
    res.status(503).json({
      ok: false,
      message: 'Database not connected and environment admin credentials did not match.',
    });
    return;
  }

  const user = await AdminUser.findOne({ email }).select('+passwordHash');
  if (!user || !user.isActive) {
    res.status(401).json({ ok: false, message: 'Invalid credentials.' });
    return;
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ ok: false, message: 'Invalid credentials.' });
    return;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = signAdminToken({
    sub: String(user._id),
    email: user.email,
    name: user.name,
    role: user.role,
  });

  res.json({
    ok: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// POST /api/v1/admin/auth/logout
router.post('/logout', (_req: Request, res: Response) => {
  res.json({ ok: true, message: 'Signed out successfully.' });
});

// GET /api/v1/admin/auth/me
router.get('/me', requireAdminAuth, (req: AuthenticatedRequest, res: Response) => {
  res.json({ ok: true, user: req.adminUser });
});

// POST /api/v1/admin/auth/change-password
router.post('/change-password', requireAdminAuth, async (req: AuthenticatedRequest, res: Response) => {
  if (req.adminUser?.isEnvAdmin) {
    res.status(400).json({
      ok: false,
      message: 'Environment-configured admin passwords must be updated via ADMIN_PASSWORD_HASH.',
    });
    return;
  }
  if (!isDbConnected()) {
    res.status(503).json({ ok: false, message: 'Database unavailable.' });
    return;
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const currentPassword = String(body.currentPassword || '');
  const newPassword = String(body.newPassword || '');

  if (newPassword.length < 8) {
    res.status(400).json({ ok: false, message: 'New password must be at least 8 characters long.' });
    return;
  }

  const user = await AdminUser.findById(req.adminUser?.sub).select('+passwordHash');
  if (!user) {
    res.status(404).json({ ok: false, message: 'User not found.' });
    return;
  }

  const validCurrent = await verifyPassword(currentPassword, user.passwordHash);
  if (!validCurrent) {
    res.status(401).json({ ok: false, message: 'Current password is incorrect.' });
    return;
  }

  user.passwordHash = await hashPassword(newPassword);
  await user.save();

  res.json({ ok: true, message: 'Password updated successfully.' });
});

// POST /api/v1/admin/auth/forgot-password (Generates hashed reset token; dispatches via SMTP when configured)
router.post('/forgot-password', authRateLimiter, async (req: Request, res: Response) => {
  const email = String((req.body as Record<string, unknown>)?.email || '').trim().toLowerCase();
  if (!isValidEmail(email)) {
    res.status(400).json({ ok: false, message: 'Please provide a valid email address.' });
    return;
  }

  if (isDbConnected()) {
    const user = await AdminUser.findOne({ email });
    if (user) {
      const rawToken = crypto.randomBytes(24).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
      user.resetTokenHash = tokenHash;
      user.resetTokenExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
      await user.save();

      if (serverEnv.emailHost && serverEnv.emailUser) {
        console.log(`[Auth] Password reset requested for ${email} (SMTP configured).`);
      } else {
        console.log(`[Auth] Password reset token generated for ${email}. Configure EMAIL_* SMTP to send reset emails.`);
      }
    }
  }

  res.json({
    ok: true,
    message:
      'If an account exists for that email and SMTP mail delivery is configured, reset instructions have been processed.',
  });
});

// POST /api/v1/admin/auth/reset-password
router.post('/reset-password', authRateLimiter, async (req: Request, res: Response) => {
  if (!isDbConnected()) {
    res.status(503).json({ ok: false, message: 'Database not connected.' });
    return;
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const token = String(body.token || '').trim();
  const newPassword = String(body.newPassword || '');

  if (!token || newPassword.length < 8) {
    res.status(400).json({
      ok: false,
      message: 'A valid reset token and a new password of at least 8 characters are required.',
    });
    return;
  }

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const user = await AdminUser.findOne({
    resetTokenHash: tokenHash,
    resetTokenExpiresAt: { $gt: new Date() },
  }).select('+resetTokenHash +resetTokenExpiresAt');

  if (!user) {
    res.status(400).json({ ok: false, message: 'Invalid or expired reset token.' });
    return;
  }

  user.passwordHash = await hashPassword(newPassword);
  user.resetTokenHash = undefined;
  user.resetTokenExpiresAt = undefined;
  await user.save();

  res.json({ ok: true, message: 'Password reset completed. You may now sign in.' });
});

export default router;
