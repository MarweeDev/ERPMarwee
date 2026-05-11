import { Router } from 'express';
import multer from 'multer';
import { mkdirSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { env } from '../../config/env.js';
import { requireAuth } from '../../middleware/auth.js';

export const filesRouter = Router();

const uploadRoot = resolve(env.uploadDir);
const allowedFolders = new Set(['documents', 'certificates']);

function safeFolder(value: unknown) {
  const folder = typeof value === 'string' && allowedFolders.has(value) ? value : 'documents';
  const destination = join(uploadRoot, folder);
  mkdirSync(destination, { recursive: true });
  return folder;
}

const storage = multer.diskStorage({
  destination: (req, _, callback) => {
    const folder = safeFolder(req.body['folder']);
    callback(null, join(uploadRoot, folder));
  },
  filename: (_, file, callback) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    callback(null, `${unique}${extname(file.originalname).toLowerCase()}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_, file, callback) => {
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];
    callback(null, allowed.includes(file.mimetype));
  }
});

filesRouter.use(requireAuth);

filesRouter.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ message: 'File is required' });
    return;
  }

  const folder = safeFolder(req.body['folder']);
  res.status(201).json({
    data: {
      filePath: `${folder}/${req.file.filename}`,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size
    }
  });
});

filesRouter.get('/preview/:folder/:filename', (req, res) => {
  const folder = safeFolder(req.params.folder);
  const filename = req.params.filename.replace(/[^a-zA-Z0-9.\-_]/g, '');
  const filePath = resolve(uploadRoot, folder, filename);
  const folderPath = resolve(uploadRoot, folder);

  if (!filePath.startsWith(folderPath)) {
    res.status(400).json({ message: 'Invalid file path' });
    return;
  }

  res.sendFile(filePath);
});
