import fs from 'fs';
import multer from 'multer';
import path from 'path';

const uploadDir = path.join(process.cwd(), 'uploads');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(_req, _file, cb) {
    cb(null, uploadDir);
  },
  filename(_req, file, cb) {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  },
});

function fileFilter(_req, file, cb) {
  if (file.fieldname === 'image' && !file.mimetype.startsWith('image/')) {
    return cb(new Error('Only image files are allowed for the image field.'));
  }

  if (file.fieldname === 'video' && !file.mimetype.startsWith('video/')) {
    return cb(new Error('Only video files are allowed for the video field.'));
  }

  cb(null, true);
}

export const projectUpload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 40 * 1024 * 1024 },
}).fields([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 },
]);

export function fileUrl(req, file) {
  if (!file) return '';
  const origin = process.env.PUBLIC_API_URL || `${req.protocol}://${req.get('host')}`;
  return `${origin}/uploads/${file.filename}`;
}
