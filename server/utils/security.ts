import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { serverEnv } from '../config/env.ts';

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      resolve(`${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  if (!storedHash || !storedHash.includes(':')) {
    return false;
  }
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) {
    return false;
  }
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      const keyBuf = Buffer.from(keyHex, 'hex');
      if (keyBuf.length !== derivedKey.length) {
        return resolve(false);
      }
      resolve(crypto.timingSafeEqual(keyBuf, derivedKey));
    });
  });
}

export interface AdminJwtPayload {
  sub: string;
  email: string;
  name: string;
  role: 'super_admin' | 'admin' | 'editor';
  isEnvAdmin?: boolean;
}

export function signAdminToken(payload: AdminJwtPayload): string {
  return jwt.sign(payload, serverEnv.jwtSecret, {
    expiresIn: serverEnv.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });
}

export function verifyAdminToken(token: string): AdminJwtPayload {
  return jwt.verify(token, serverEnv.jwtSecret) as AdminJwtPayload;
}

export function generateSafeCode(prefix: string): string {
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  const stamp = Date.now().toString().slice(-4);
  return `${prefix}-${stamp}-${random}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function isValidPhone(phone: string): boolean {
  const digits = normalizePhoneDigits(phone);
  return digits.length >= 10 && digits.length <= 15;
}

export function escapeCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  const sanitized = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${sanitized.replace(/"/g, '""')}"`;
}
