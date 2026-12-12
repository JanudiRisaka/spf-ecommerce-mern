import express, { Request, Response } from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (cloudName && apiKey && apiSecret) {
  cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret });
  const storage = new CloudinaryStorage({
    cloudinary,
    params: () => ({ folder: 'spf-ecommerce-products', allowed_formats: ['jpeg', 'png', 'jpg', 'webp'] }),
  });
  const upload = multer({ storage });

  router.post('/', protect, admin, upload.single('image'), (req: Request, res: Response) => {
    if (!req.file) {
      res.status(400).json({ success: false, message: 'No file uploaded.' });
      return;
    }

    res.json({ success: true, message: 'Image uploaded successfully', imageUrl: req.file.path });
  });
} else {
  router.post('/', protect, admin, (_req, res) => {
    res.status(503).json({ success: false, message: 'Configure Cloudinary to upload product images.' });
  });
}

export default router;
