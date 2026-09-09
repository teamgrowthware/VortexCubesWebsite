import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    // Determine the resource_type based on mimetype
    let resource_type = 'auto';
    if (file.mimetype.startsWith('video/')) {
      resource_type = 'video';
    } else if (file.mimetype.startsWith('image/')) {
      resource_type = 'image';
    }
    
    return {
      folder: 'vortexcubes_projects',
      resource_type: resource_type,
    };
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
  // Cloudinary returns the full secure URL in `file.path`
  return file.path;
}
