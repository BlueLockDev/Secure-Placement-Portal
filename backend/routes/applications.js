import express from 'express';
import { authenticateToken, authorizeRole, authorizePermission } from '../middleware/auth.js';
import { UserDB } from '../db/userDB.js';
import { encrypt, decrypt } from '../utils/encryption.js';
import { createDigitalSignature, verifyDigitalSignature } from '../utils/hashing.js';
import { signApproval, verifyApprovalSignature, ensureAdminKeypair } from '../utils/rsaSign.js';
import { encodeBase64, decodeBase64 } from '../utils/encoding.js';

const router = express.Router();

/**
 * @route GET /api/applications
 * @desc Get all applications (with role-based filtering)
 * @access Private (Student, Recruiter, Admin)
 */
router.get(
  '/',
  authenticateToken,
  authorizePermission('ApplicationForm', 'READ'),
  async (req, res) => {
    try {
      const { role, id } = req.user;

      // Mock applications data
      const applications = [
        {
          id: 'APP001',
          studentId: 'student_001',
          studentName: 'John Doe',
          position: 'Software Engineer',
          company: 'Tech Corp',
          status: 'under_review',
          appliedDate: '2024-01-15',
        },
        {
          id: 'APP002',
          studentId: 'student_002',
          studentName: 'Jane Smith',
          position: 'Data Scientist',
          company: 'Analytics Inc',
          status: 'approved',
          appliedDate: '2024-01-10',
        },
      ];

      // Filter based on role
      let filtered = applications;
      if (role === 'student') {
        filtered = applications.filter((app) => app.studentId === id);
      }

      res.status(200).json({
        applications: filtered,
        total: filtered.length,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

/**
 * @route POST /api/applications/submit
 * @desc Submit new application
 * @access Private (Student only)
 */
router.post(
  '/submit',
  authenticateToken,
  authorizeRole(['student']),
  authorizePermission('ApplicationForm', 'SUBMIT'),
  async (req, res) => {
    try {
      const { position, company, resume } = req.body;

      // Encrypt sensitive resume data
      const encryptedResume = encrypt(resume || '');

      // Create digital signature for application integrity
      const applicationData = JSON.stringify({
        studentId: req.user.id,
        position,
        company,
        timestamp: new Date().toISOString(),
      });

      const signature = createDigitalSignature(applicationData);

      const application = {
        id: `APP${Date.now()}`,
        studentId: req.user.id,
        position,
        company,
        resume: encryptedResume,
        status: 'submitted',
        submittedAt: new Date(),
        signature, // For integrity verification
      };

      res.status(201).json({
        message: 'Application submitted successfully',
        application: {
          id: application.id,
          position,
          company,
          status: application.status,
        },
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

/**
 * @route GET /api/applications/:id
 * @desc Get application details
 * @access Private (Student can view own, Recruiter/Admin can view assigned)
 */

/**
 * @route GET /api/applications/:id/verify-signature
 * @desc Verify stored digital signature for an application's approval
 * @access Private (Admin/Recruiter) — used for audit/demo
 */
router.get('/:id/verify-signature', authenticateToken, authorizeRole(['admin','recruiter']), async (req, res) => {
  try {
    const result = verifyApprovalSignature(req.params.id);
    return res.status(200).json({ verification: result });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { role, id } = req.user;

    // Mock application
    const application = {
      id: req.params.id,
      studentId: 'student_001',
      studentName: 'John Doe',
      position: 'Software Engineer',
      company: 'Tech Corp',
      status: 'under_review',
      submittedAt: '2024-01-15',
    };

    // Check permissions
    if (role === 'student' && application.studentId !== id) {
      return res.status(403).json({ error: 'Cannot view other student applications' });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route PUT /api/applications/:id/approve
 * @desc Approve application
 * @access Private (Admin only)
 */
router.put(
  '/:id/approve',
  authenticateToken,
  authorizeRole(['admin']),
  authorizePermission('ApplicationReview', 'APPROVE'),
  async (req, res) => {
    try {
      // Build approval payload required for digital signature
      // We accept optional `studentId` and `internshipId` from request body
      // (in production these would be fetched from persistent application records)
      const approvalPayload = {
        application_id: req.params.id,
        student_id: req.body.studentId || req.body.student_id || null,
        internship_id: req.body.internshipId || req.body.internship_id || null,
        approval_timestamp: new Date().toISOString(),
        approval_status: 'APPROVED',
      };

      // Create and store an RSA-based digital signature for the approval
      // Purpose: proves the approval came from this admin and the approval
      // data hasn't been tampered with (authenticity + integrity + non-repudiation).
      // Implementation detail: signApproval will ensure the admin has an RSA
      // keypair (generate if missing), compute a SHA-256 hash of the canonical
      // approval data, sign it with the admin's private key and store the
      // signature (and metadata) in the approvals DB.
      const rsaRecord = await (async () => {
        try {
          const rec = signApproval(approvalPayload, req.user.id);
          return rec;
        } catch (err) {
          // If signature process fails, return error (do not break existing API contract)
          return { error: err.message };
        }
      })();

      if (rsaRecord && rsaRecord.error) {
        return res.status(500).json({ error: `Signature generation failed: ${rsaRecord.error}` });
      }

      // Respond with approval audit including RSA signature (base64)
      res.status(200).json({
        message: 'Application approved',
        audit: {
          action: 'APPROVED',
          timestamp: approvalPayload.approval_timestamp,
          rsaSignature: rsaRecord.signature,
          signatureHash: rsaRecord.signatureHash,
          signerAdminId: rsaRecord.adminId,
        },
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

/**
 * @route GET /api/applications/security/acl-matrix
 * @desc Get Access Control Matrix (for demonstration)
 * @access Private (Admin only)
 */
router.get(
  '/security/acl-matrix',
  authenticateToken,
  authorizeRole(['admin']),
  async (req, res) => {
    try {
      const acl = require('../utils/acl.js');
      const matrix = acl.getAccessControlMatrix();

      res.status(200).json({
        message: 'Access Control Matrix',
        matrix,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

export default router;
