import path from 'path';
import fs from 'fs';

export const fileAccess = (req, res, next) => {
  const { filename, folder } = req.params;
  const basePath = path.join(process.cwd(), 'uploads', folder, filename);

  if (!fs.existsSync(basePath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Optional: restrict to admin
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized to access this file' });
  }

  req.filePath = basePath;
  next();
};
