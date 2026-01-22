import multer from 'multer';
import fs from 'fs';
import path from 'path';

// Ensure directory exists
const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
};

// General storage builder
export const buildStorage = (folderName) => {
  const dir = path.join(process.cwd(), 'uploads', folderName);
  ensureDir(dir);
  return multer.diskStorage({
    destination: (_, __, cb) => cb(null, dir),
    filename: (_, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
      const ext = path.extname(file.originalname);
      cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
    }
  });
};

// File uploaders
export const uploadProductImage = multer({
  storage: buildStorage('products'),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (_, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image uploads allowed'));
    }
    cb(null, true);
  }
});

export const uploadReport = multer({ storage: buildStorage('reports') });
