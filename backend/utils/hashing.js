import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

/**
 * HASHING & DIGITAL SIGNATURE MODULE
 * Implements password hashing with salt and digital signatures
 */

/**
 * Generates a cryptographic hash with salt for password storage
 * @param {string} password - Password to hash
 * @param {number} saltRounds - Number of salt rounds (default 10)
 * @returns {object} - { salt, hash }
 */
export const hashPasswordWithSalt = (password) => {
  // Generate random salt (16 bytes)
  const salt = crypto.randomBytes(16).toString('hex');
  
  // Hash password with salt using PBKDF2
  // 100,000 iterations for stronger security
  const hash = crypto
    .pbkdf2Sync(password, salt, 100000, 64, 'sha512')
    .toString('hex');
  
  return { salt, hash };
};

/**
 * Verifies password against stored hash and salt
 * @param {string} password - Password to verify
 * @param {string} salt - Stored salt
 * @param {string} hash - Stored hash
 * @returns {boolean} - True if password matches
 */
export const verifyPasswordWithSalt = (password, salt, hash) => {
  const computedHash = crypto
    .pbkdf2Sync(password, salt, 100000, 64, 'sha512')
    .toString('hex');
  
  return computedHash === hash;
};

/**
 * Creates a digital signature for data integrity
 * Uses HMAC-SHA256 to sign data
 * @param {string} data - Data to sign
 * @param {string} secret - Secret key for signing
 * @returns {string} - Digital signature in hex
 */
export const createDigitalSignature = (data, secret = process.env.JWT_SECRET) => {
  return crypto
    .createHmac('sha256', secret)
    .update(data)
    .digest('hex');
};

/**
 * Verifies digital signature for data authenticity
 * @param {string} data - Original data
 * @param {string} signature - Signature to verify
 * @param {string} secret - Secret key used for signing
 * @returns {boolean} - True if signature is valid
 */
export const verifyDigitalSignature = (data, signature, secret = process.env.JWT_SECRET) => {
  const computedSignature = createDigitalSignature(data, secret);
  // Constant-time comparison to prevent timing attacks
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(computedSignature)
  );
};

/**
 * Generates a JWT token with digital signature
 * @param {object} payload - Data to encode in token
 * @param {string} expiresIn - Token expiration time
 * @returns {string} - Signed JWT token
 */
export const generateJWT = (payload, expiresIn = process.env.JWT_EXPIRE) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn });
};

/**
 * Verifies and decodes JWT token
 * @param {string} token - JWT token to verify
 * @returns {object} - Decoded payload
 */
export const verifyJWT = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

/**
 * Generates a secure refresh token
 * @param {string} userId - User ID
 * @returns {string} - Refresh token
 */
export const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRE,
  });
};

/**
 * Verifies refresh token
 * @param {string} token - Refresh token
 * @returns {object} - Decoded payload
 */
export const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
  } catch (error) {
    throw new Error('Invalid or expired refresh token');
  }
};

export default {
  hashPasswordWithSalt,
  verifyPasswordWithSalt,
  createDigitalSignature,
  verifyDigitalSignature,
  generateJWT,
  verifyJWT,
  generateRefreshToken,
  verifyRefreshToken,
};
