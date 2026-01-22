import fs from 'fs';
import path from 'path';

export const downloadFile = (req, res) => {
  const filePath = req.filePath;
  const filename = path.basename(filePath);

  res.download(filePath, filename, (err) => {
    if (err) {
      console.error('Download error:', err);
      res.status(500).json({ error: 'Error downloading file' });
    }
  });
};

export const listFiles = (req, res) => {
  const folderPath = path.join(process.cwd(), 'uploads', req.params.folder);
  if (!fs.existsSync(folderPath)) {
    return res.status(404).json({ error: 'Folder not found' });
  }

  const files = fs.readdirSync(folderPath).map(file => ({
    name: file,
    path: `/api/files/${req.params.folder}/${file}`
  }));

  res.json(files);
};
