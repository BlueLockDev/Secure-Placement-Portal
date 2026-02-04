import crypto from 'crypto';
import { UserDB } from '../db/userDB.js';
import { ApprovalsDB } from '../db/approvalsDB.js';

/**
 * RSA Signing Helpers (demo PKI)
 * - Generates RSA keypair for an admin (if not present)
 * - Signs approval payloads (SHA-256 hash then RSA sign)
 * - Verifies signatures using admin public key
 *
 * Notes:
 * - This is intentionally minimal and demonstration-only (not production PKI)
 * - Keys are stored in memory (attached to user record) for demo and viva
 */

// Generate RSA key pair (PEM encoded)
export const generateRSAKeyPair = () => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: { type: 'spki', format: 'pem' },
    privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
  });

  return { publicKey, privateKey };
};

// Ensure admin user has an RSA keypair; store on user record if missing
export const ensureAdminKeypair = (adminId) => {
  const user = UserDB.findById(adminId);
  if (!user) throw new Error('Admin user not found');

  if (!user.rsaPrivateKey || !user.rsaPublicKey) {
    const { publicKey, privateKey } = generateRSAKeyPair();
    // Persist keys to the in-memory user record (demo only)
    UserDB.updateUser(adminId, {
      rsaPrivateKey: privateKey,
      rsaPublicKey: publicKey,
      // Mark when keys were created
      rsaKeyCreatedAt: new Date(),
    });
    return { publicKey, privateKey };
  }

  return {
    publicKey: user.rsaPublicKey,
    privateKey: user.rsaPrivateKey,
  };
};

// Create canonical string of approval fields (fixed order) to avoid ambiguity
const canonicalApprovalString = ({ application_id, student_id, internship_id, approval_timestamp, approval_status }) => {
  // Ordered and pipe-delimited for deterministic hashing
  return `${application_id}|${student_id}|${internship_id || ''}|${approval_timestamp}|${approval_status}`;
};

/**
 * Sign approval data using Admin's RSA private key.
 * - Computes SHA-256 of canonical approval string
 * - Signs the hash with RSA private key
 * - Stores signature and metadata in ApprovalsDB
 *
 * Returns the stored approval record (includes signature and publicKey used)
 */
export const signApproval = ({ application_id, student_id, internship_id, approval_timestamp, approval_status }, adminId) => {
  // Ensure admin has keypair (generate if missing)
  const { publicKey, privateKey } = ensureAdminKeypair(adminId);

  // Canonicalize and hash
  const canonical = canonicalApprovalString({ application_id, student_id, internship_id, approval_timestamp, approval_status });
  const hash = crypto.createHash('sha256').update(canonical).digest('hex');

  // Sign the hash (we sign the digest; using RSA-SHA256 algorithm)
  // Note: we perform an explicit hash as required, then sign that digest.
  const signature = crypto.sign('sha256', Buffer.from(canonical, 'utf8'), {
    key: privateKey,
    padding: crypto.constants.RSA_PKCS1_PADDING,
  });

  const signatureB64 = signature.toString('base64');

  // Store in approvals DB (non-destructive addition)
  const record = ApprovalsDB.addApproval({
    applicationId: application_id,
    studentId: student_id,
    internshipId: internship_id || null,
    adminId,
    approvalTimestamp: approval_timestamp,
    approvalStatus: approval_status,
    signature: signatureB64,
    signatureHash: hash,
    publicKeyPem: publicKey,
  });

  return record;
};

/**
 * Verify approval signature using stored public key.
 * Returns { valid: boolean, reason?: string }
 */
export const verifyApprovalSignature = (applicationId) => {
  const rec = ApprovalsDB.getApprovalByApplicationId(applicationId);
  if (!rec) return { valid: false, reason: 'Approval record not found' };

  const { applicationId: appId, studentId, internshipId, approvalTimestamp, approvalStatus, signature, publicKeyPem } = rec;

  const canonical = canonicalApprovalString({
    application_id: appId,
    student_id: studentId,
    internship_id: internshipId,
    approval_timestamp: approvalTimestamp,
    approval_status: approvalStatus,
  });

  const computedHash = crypto.createHash('sha256').update(canonical).digest('hex');
  if (computedHash !== rec.signatureHash) {
    return { valid: false, reason: 'Data hash mismatch (data tampered)' };
  }

  // Verify the signature with the public key
  const isValid = crypto.verify('sha256', Buffer.from(canonical, 'utf8'), {
    key: publicKeyPem,
    padding: crypto.constants.RSA_PKCS1_PADDING,
  }, Buffer.from(signature, 'base64'));

  return { valid: !!isValid };
};

export default {
  generateRSAKeyPair,
  ensureAdminKeypair,
  signApproval,
  verifyApprovalSignature,
};