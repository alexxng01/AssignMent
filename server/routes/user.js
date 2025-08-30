import express from 'express';
import multer from 'multer';
import { authenticateToken } from '../middleware/auth.js';
import { updateProfile } from '../controllers/userController.js';

const router = express.Router();

// Configure Multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Profile update route
router.put('/profile', authenticateToken, upload.single('profileImage'), updateProfile);

export default router;
