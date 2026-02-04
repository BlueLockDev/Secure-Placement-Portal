import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

/**
 * ENCRYPTION MODULE
 * Implements AES-256-CBC encryption for sensitive data
 */

const ALGORITHM = 'aes-256-cbc';
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'abcdefghijklmnopqrstuvwxyz123456';

// Ensure key is 32 bytes for AES-256
const key = crypto
  .createHash('sha256')
  .update(ENCRYPTION_KEY)
  .digest();

/**
 * Encrypts sensitive data using AES-256-CBC
 * @param {string} text - Data to encrypt
 * @returns {string} - Encrypted data with IV prepended
 */
export const encrypt = (text) => {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  // Prepend IV to encrypted data (separated by :)
  return iv.toString('hex') + ':' + encrypted;
};

/**
 * Decrypts AES-256-CBC encrypted data
 * @param {string} encryptedData - Encrypted data with IV
 * @returns {string} - Decrypted plaintext
 */
export const decrypt = (encryptedData) => {
  const parts = encryptedData.split(':');
  const iv = Buffer.from(parts[0], 'hex');
  const encrypted = parts[1];
  
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};

/**
 * Generates a cryptographic key pair for RSA encryption
 * @returns {object} - Public and private keys in PEM format
 */
export const generateRSAKeyPair = () => {
  return crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem',
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem',
    },
  });
};

/**
 * Encrypts data with public key (asymmetric encryption)
 * @param {string} publicKey - RSA public key
 * @param {string} data - Data to encrypt
 * @returns {string} - Encrypted data in base64
 */
export const encryptWithPublicKey = (publicKey, data) => {
  const buffer = Buffer.from(data, 'utf8');
  const encrypted = crypto.publicEncrypt(publicKey, buffer);
  return encrypted.toString('base64');
};

/**
 * Decrypts data with private key (asymmetric decryption)
 * @param {string} privateKey - RSA private key
 * @param {string} encryptedData - Encrypted data in base64
 * @returns {string} - Decrypted plaintext
 */
export const decryptWithPrivateKey = (privateKey, encryptedData) => {
  const buffer = Buffer.from(encryptedData, 'base64');
  const decrypted = crypto.privateDecrypt(privateKey, buffer);
  return decrypted.toString('utf8');
};

export default {
  encrypt,
  decrypt,
  generateRSAKeyPair,
  encryptWithPublicKey,
  decryptWithPrivateKey,
};
