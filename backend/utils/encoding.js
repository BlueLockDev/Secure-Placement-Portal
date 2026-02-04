import crypto from 'crypto';

/**
 * ENCODING MODULE
 * Implements Base64 and QR Code encoding/decoding
 */

/**
 * Encodes data to Base64
 * @param {string} data - Data to encode
 * @returns {string} - Base64 encoded string
 */
export const encodeBase64 = (data) => {
  return Buffer.from(data, 'utf8').toString('base64');
};

/**
 * Decodes Base64 string
 * @param {string} encodedData - Base64 encoded string
 * @returns {string} - Decoded data
 */
export const decodeBase64 = (encodedData) => {
  return Buffer.from(encodedData, 'base64').toString('utf8');
};

/**
 * Encodes data to Base64URL (URL-safe variant)
 * Replaces + with -, / with _, and removes = padding
 * @param {string} data - Data to encode
 * @returns {string} - Base64URL encoded string
 */
export const encodeBase64URL = (data) => {
  return Buffer.from(data, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
};

/**
 * Decodes Base64URL string
 * @param {string} encodedData - Base64URL encoded string
 * @returns {string} - Decoded data
 */
export const decodeBase64URL = (encodedData) => {
  // Add padding back
  let padded = encodedData;
  const padding = 4 - (encodedData.length % 4);
  if (padding && padding !== 4) {
    padded += '='.repeat(padding);
  }

  // Reverse URL-safe replacements
  padded = padded.replace(/-/g, '+').replace(/_/g, '/');
  
  return Buffer.from(padded, 'base64').toString('utf8');
};

/**
 * Encodes data to Hex (hexadecimal)
 * Useful for binary data representation
 * @param {string} data - Data to encode
 * @returns {string} - Hex encoded string
 */
export const encodeHex = (data) => {
  return Buffer.from(data, 'utf8').toString('hex');
};

/**
 * Decodes Hex string
 * @param {string} encodedData - Hex encoded string
 * @returns {string} - Decoded data
 */
export const decodeHex = (encodedData) => {
  return Buffer.from(encodedData, 'hex').toString('utf8');
};

/**
 * Generates a secure token using Base64URL encoding
 * Used for password reset tokens, email verification, etc.
 * @param {number} length - Token length in bytes
 * @returns {string} - Secure random token
 */
export const generateSecureToken = (length = 32) => {
  return encodeBase64URL(crypto.randomBytes(length).toString('hex'));
};

/**
 * Encodes user ID for safe transmission
 * @param {string} userId - User ID to encode
 * @returns {string} - Encoded user ID
 */
export const encodeUserId = (userId) => {
  return encodeBase64URL(userId);
};

/**
 * Decodes user ID from encoded format
 * @param {string} encodedId - Encoded user ID
 * @returns {string} - Decoded user ID
 */
export const decodeUserId = (encodedId) => {
  return decodeBase64URL(encodedId);
};

export default {
  encodeBase64,
  decodeBase64,
  encodeBase64URL,
  decodeBase64URL,
  encodeHex,
  decodeHex,
  generateSecureToken,
  encodeUserId,
  decodeUserId,
};
