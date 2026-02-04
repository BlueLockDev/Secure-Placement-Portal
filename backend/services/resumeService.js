/**
 * RESUME SERVICE
 * Handles resume/document upload, storage, and retrieval
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { UserDB } from '../db/userDB.js';
import { encrypt, decrypt } from '../utils/encryption.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

export const resumeService = {
  /**
   * Upload resume for a user
   * @param {string} userId - User ID
   * @param {Express.Multer.File} file - Uploaded file
   * @returns {Object} - Upload result with file metadata
   */
  uploadResume: async (userId, file) => {
    if (!file) {
      throw new Error('No file uploaded');
    }

    const user = UserDB.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Validate file type (only PDF and DOC formats)
    const allowedMimes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (!allowedMimes.includes(file.mimetype)) {
      throw new Error('Invalid file type. Only PDF and Word documents are allowed.');
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      throw new Error('File size exceeds 5MB limit');
    }

    // Generate unique filename with user ID
    const timestamp = Date.now();
    const originalName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    const filename = `${userId}_${timestamp}_${originalName}`;
    const filepath = path.join(uploadsDir, filename);

    try {
      // Save file to disk
      fs.writeFileSync(filepath, file.buffer);

      // Store resume metadata in database
      const resumeMetadata = {
        userId,
        filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        uploadedAt: new Date(),
        filepath: filename, // Store relative path
      };

      // Update user with resume info
      UserDB.updateUser(userId, {
        resume: resumeMetadata,
        resumePath: filename,
      });

      return {
        success: true,
        message: 'Resume uploaded successfully',
        resume: {
          filename: resumeMetadata.filename,
          originalName: resumeMetadata.originalName,
          size: resumeMetadata.size,
          uploadedAt: resumeMetadata.uploadedAt,
          url: `/api/resumes/download/${filename}`,
        },
      };
    } catch (error) {
      console.error('Error uploading resume:', error.message);
      // Clean up file if metadata save failed
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      throw new Error('Failed to upload resume');
    }
  },

  /**
   * Get resume for a user
   * @param {string} userId - User ID
   * @returns {Object} - Resume metadata
   */
  getResume: async (userId) => {
    const user = UserDB.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (!user.resume) {
      throw new Error('No resume found for this user');
    }

    return {
      success: true,
      resume: {
        filename: user.resume.filename,
        originalName: user.resume.originalName,
        size: user.resume.size,
        uploadedAt: user.resume.uploadedAt,
        url: `/api/resumes/download/${user.resume.filename}`,
      },
    };
  },

  /**
   * Download resume file
   * @param {string} filename - Filename to download
   * @param {string} requestingUserId - ID of user requesting download
   * @returns {Buffer} - File buffer
   */
  downloadResume: async (filename, requestingUserId) => {
    const filepath = path.join(uploadsDir, filename);

    // Security: Check if file exists and belongs to requesting user or user is admin
    if (!fs.existsSync(filepath)) {
      throw new Error('File not found');
    }

    // Extract userId from filename (format: userId_timestamp_name)
    const fileUserId = filename.split('_')[0];
    const requestingUser = UserDB.findById(requestingUserId);

    // Allow download if user owns the file or is admin
    if (fileUserId !== requestingUserId && requestingUser.role !== 'admin') {
      throw new Error('Unauthorized: You do not have permission to access this file');
    }

    try {
      const fileBuffer = fs.readFileSync(filepath);
      return {
        buffer: fileBuffer,
        filename: filename,
      };
    } catch (error) {
      throw new Error('Failed to download resume');
    }
  },

  /**
   * Delete resume for a user
   * @param {string} userId - User ID
   */
  deleteResume: async (userId) => {
    const user = UserDB.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (!user.resume) {
      throw new Error('No resume to delete');
    }

    try {
      const filepath = path.join(uploadsDir, user.resume.filename);
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }

      // Remove resume from user database
      UserDB.updateUser(userId, {
        resume: null,
        resumePath: null,
      });

      return {
        success: true,
        message: 'Resume deleted successfully',
      };
    } catch (error) {
      throw new Error('Failed to delete resume');
    }
  },

  /**
   * List all resumes (Admin only)
   */
  listAllResumes: async () => {
    const users = UserDB.getAllUsers();
    const resumes = users
      .filter((user) => user.resume)
      .map((user) => ({
        userId: user.id,
        userName: user.name,
        email: user.email,
        resume: {
          filename: user.resume.filename,
          originalName: user.resume.originalName,
          size: user.resume.size,
          uploadedAt: user.resume.uploadedAt,
          url: `/api/resumes/download/${user.resume.filename}`,
        },
      }));

    return {
      success: true,
      total: resumes.length,
      resumes,
    };
  },
};
