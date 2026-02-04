import express from 'express';
import multer from 'multer';
import { resumeService } from '../services/resumeService.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(), // Store in memory temporarily
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
  fileFilter: (req, file, cb) => {
    // Validate MIME type
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF and Word documents allowed.'));
    }
  },
});

/**
 * @route POST /api/resumes/upload
 * @desc Upload resume for authenticated user
 * @access Private (All authenticated users)
 */
router.post(
  '/upload',
  authenticateToken,
  upload.single('resume'),
  async (req, res) => {
    try {
      const result = await resumeService.uploadResume(req.user.id, req.file);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

/**
 * @route GET /api/resumes/my-resume
 * @desc Get own resume metadata
 * @access Private (All authenticated users)
 */
router.get('/my-resume', authenticateToken, async (req, res) => {
  try {
    const result = await resumeService.getResume(req.user.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route GET /api/resumes/download/:filename
 * @desc Download a resume file
 * @access Private (File owner or Admin)
 */
router.get(
  '/download/:filename',
  authenticateToken,
  async (req, res) => {
    try {
      const { filename } = req.params;
      const result = await resumeService.downloadResume(
        filename,
        req.user.id
      );

      // Set response headers for file download
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${result.filename}"`
      );
      res.send(result.buffer);
    } catch (error) {
      res.status(403).json({ error: error.message });
    }
  }
);

/**
 * @route DELETE /api/resumes/delete
 * @desc Delete own resume
 * @access Private (All authenticated users)
 */
router.delete('/delete', authenticateToken, async (req, res) => {
  try {
    const result = await resumeService.deleteResume(req.user.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route GET /api/resumes/all
 * @desc Get all resumes (Admin only)
 * @access Private (Admin)
 */
router.get(
  '/all',
  authenticateToken,
  authorizeRole('admin'),
  async (req, res) => {
    try {
      const result = await resumeService.listAllResumes();
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

export default router;
