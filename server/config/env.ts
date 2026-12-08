import 'dotenv/config';
import crypto from 'node:crypto';

// Runtime ephemeral fallback for JWT signing if JWT_SECRET is not yet set in environment
const runtimeJwtFallback = crypto.randomBytes(32).toString('hex');

export const serverEnv = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT || 3000),
  host: '0.0.0.0',
  appBaseUrl: process.env.APP_BASE_URL || process.env.APP_URL || 'http://localhost:3000',
  mongodbUri: process.env.MONGODB_URI || '',
  jwtSecret: process.env.JWT_SECRET || runtimeJwtFallback,
  jwtConfigured: Boolean(process.env.JWT_SECRET),
  jwtExpiresIn: '12h',
  adminEmail: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminPasswordHash: (process.env.ADMIN_PASSWORD_HASH || '').trim(),
  whatsappNumber: process.env.WHATSAPP_NUMBER || '919889285285',
  contactPhone: process.env.CONTACT_PHONE || '+91 9889285285',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  emailHost: process.env.EMAIL_HOST || '',
  emailPort: Number(process.env.EMAIL_PORT || 587),
  emailUser: process.env.EMAIL_USER || '',
  emailPassword: process.env.EMAIL_PASSWORD || '',
  emailFrom: process.env.EMAIL_FROM || '',
  googleSheetsSyncKey: (process.env.GOOGLE_SHEETS_SYNC_KEY || '').trim(),
  googleSheetsWebhookUrl: (process.env.GOOGLE_SHEETS_WEBHOOK_URL || '').trim(),
};
