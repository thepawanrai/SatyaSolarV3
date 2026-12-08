import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';

const UPLOADS_ROOT = path.resolve(process.cwd(), 'uploads');
const IMAGES_DIR = path.resolve(UPLOADS_ROOT, 'images');
const RESUMES_DIR = path.resolve(UPLOADS_ROOT, 'resumes');
const SUPPORT_DIR = path.resolve(UPLOADS_ROOT, 'support');

for (const dir of [UPLOADS_ROOT, IMAGES_DIR, RESUMES_DIR, SUPPORT_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

const IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const RESUME_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);
const RESUME_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);

function createStorage(targetDir: string) {
  return multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, targetDir);
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  });
}

export const uploadImageMiddleware = multer({
  storage: createStorage(IMAGES_DIR),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (IMAGE_MIME_TYPES.has(file.mimetype) && IMAGE_EXTENSIONS.has(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, and WebP images up to 5MB are allowed.'));
    }
  },
});

export const uploadSupportPhotosMiddleware = multer({
  storage: createStorage(SUPPORT_DIR),
  limits: { fileSize: 5 * 1024 * 1024, files: 3 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (IMAGE_MIME_TYPES.has(file.mimetype) && IMAGE_EXTENSIONS.has(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, and WebP photos up to 5MB are allowed.'));
    }
  },
});

export const uploadResumeMiddleware = multer({
  storage: createStorage(RESUMES_DIR),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (RESUME_MIME_TYPES.has(file.mimetype) && RESUME_EXTENSIONS.has(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX resumes up to 5MB are allowed.'));
    }
  },
});

export function resolveSafeUploadPath(subFolder: 'images' | 'resumes' | 'support', filename: string): string | null {
  const baseDir = path.resolve(UPLOADS_ROOT, subFolder);
  const safeName = path.basename(filename);
  const resolved = path.resolve(baseDir, safeName);
  if (!resolved.startsWith(baseDir + path.sep)) {
    return null;
  }
  return resolved;
}
