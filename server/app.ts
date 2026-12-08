import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import helmet from 'helmet';
import cors from 'cors';
import healthRoutes from './routes/health.routes.ts';
import inquiryRoutes from './routes/inquiry.routes.ts';
import publicIntakeRoutes from './routes/v1/publicIntakeRoutes.ts';
import publicContentRoutes from './routes/v1/publicContentRoutes.ts';
import adminAuthRoutes from './routes/v1/adminAuthRoutes.ts';
import adminDashboardRoutes from './routes/v1/adminDashboardRoutes.ts';
import googleSheetsRoutes from './routes/v1/googleSheetsRoutes.ts';
import { apiNotFoundHandler, globalErrorHandler } from './middleware/errorHandler.ts';
import {
  generalApiLimiter,
  requestLoggerMiddleware,
  sanitizeRequestMiddleware,
} from './middleware/security.ts';
import { resolveSafeUploadPath } from './middleware/upload.ts';
import { serverEnv } from './config/env.ts';
import { isDbConnected } from './config/db.ts';
import { BlogPost, PortfolioProject } from './models/index.ts';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      frameguard: false, // Allows AI Studio iframe preview while keeping core security headers
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  const apiCorsMiddleware = cors((req, callback) => {
    const originHeader = req.headers.origin;
    const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
    if (!origin) {
      callback(null, { origin: true, credentials: false });
      return;
    }

    const rawHostHeader = req.headers['x-forwarded-host'] || req.headers.host || '';
    const rawHost = Array.isArray(rawHostHeader) ? rawHostHeader[0] : rawHostHeader;
    const requestHost = rawHost.split(',')[0].trim().toLowerCase();

    let originHost = '';
    try {
      originHost = new URL(origin).host.toLowerCase();
    } catch {
      callback(null, { origin: false, credentials: false });
      return;
    }

    const isAllowed =
      (requestHost && originHost === requestHost) ||
      origin.startsWith('http://localhost') ||
      origin.startsWith('http://127.0.0.1') ||
      origin === serverEnv.appBaseUrl ||
      origin.endsWith('.run.app');

    callback(null, { origin: isAllowed, credentials: false });
  });

  app.use('/api', apiCorsMiddleware);
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(sanitizeRequestMiddleware);
  app.use(requestLoggerMiddleware);

  // Confined file retrieval for uploaded images, support photos, and resumes
  app.get('/uploads/:folder/:filename', (req: Request, res: Response) => {
    const folder = String(req.params.folder || '');
    const filename = String(req.params.filename || '');
    if (folder !== 'images' && folder !== 'support' && folder !== 'resumes') {
      res.status(404).end();
      return;
    }
    const safePath = resolveSafeUploadPath(folder, filename);
    if (!safePath || !fs.existsSync(safePath)) {
      res.status(404).end();
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(safePath);
  });

  // Dynamic XML Sitemap reflecting published CMS entries
  app.get('/sitemap.xml', async (req: Request, res: Response) => {
    const base = serverEnv.appBaseUrl || `${req.protocol}://${req.get('host')}`;
    const staticPaths = [
      '/',
      '/about',
      '/about/company-profile',
      '/about/leadership-team',
      '/anand-yadav',
      '/about/media-awards',
      '/services',
      '/solar-solutions',
      '/solar-solutions/on-grid',
      '/solar-solutions/off-grid',
      '/solar-solutions/hybrid',
      '/industries',
      '/industries/manufacturing',
      '/industries/housing',
      '/industries/hospitals',
      '/industries/educational-institutions',
      '/industries/hotels',
      '/industries/commercial-buildings',
      '/industries/government-psus',
      '/pm-surya-ghar-yojana',
      '/calculators/solar-installation',
      '/calculators/solar-energy',
      '/portfolio',
      '/partners',
      '/blog',
      '/contact',
      '/testimonials',
      '/gallery',
      '/maintenance-support',
      '/careers',
      '/refer-and-earn',
      '/become-a-channel-partner',
      '/help-center',
      '/warranty-guarantee',
      '/faqs',
      '/legal',
      '/privacy-policy',
      '/terms-and-conditions',
      '/cancellation-policy',
    ];

    const dynamicPaths: string[] = [];
    if (isDbConnected()) {
      const [blogs, projects] = await Promise.all([
        BlogPost.find({ status: 'published' }).select('slug').lean(),
        PortfolioProject.find({ isPublished: true }).select('slug').lean(),
      ]);
      for (const b of blogs as Array<{ slug?: string }>) {
        if (b.slug) dynamicPaths.push(`/blog/${b.slug}`);
      }
      for (const p of projects as Array<{ slug?: string }>) {
        if (p.slug) dynamicPaths.push(`/portfolio/${p.slug}`);
      }
    }

    const allUrls = Array.from(new Set([...staticPaths, ...dynamicPaths]));
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
      .map((u) => `  <url><loc>${base.replace(/\/$/, '')}${u}</loc></url>`)
      .join('\n')}\n</urlset>`;

    res.setHeader('Content-Type', 'application/xml');
    res.send(xml);
  });

  // Health & Versioned REST API v1
  app.use('/api', generalApiLimiter);
  app.use('/api', healthRoutes);
  app.use('/api', inquiryRoutes);
  app.use('/api/v1', publicIntakeRoutes);
  app.use('/api/v1', publicContentRoutes);
  app.use('/api/v1/admin/auth', adminAuthRoutes);
  app.use('/api/v1/admin', adminDashboardRoutes);
  app.use('/api/v1/integrations/google-sheets', googleSheetsRoutes);

  // Explicit 404 for unknown API paths BEFORE SPA fallback
  app.use('/api', apiNotFoundHandler);

  app.use(globalErrorHandler);

  return app;
}

export function mountProductionStatic(app: express.Express, rootDir: string) {
  const distDir = path.resolve(rootDir, 'dist');
  const indexHtml = path.resolve(distDir, 'index.html');

  if (fs.existsSync(distDir)) {
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        index: false,
      }),
    );
  }

  app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) {
      res.status(404).json({ ok: false, message: 'API endpoint not found.' });
      return;
    }
    if (fs.existsSync(indexHtml)) {
      res.sendFile(indexHtml);
      return;
    }
    res.status(503).send('Production build not found. Run npm run build first.');
  });
}
