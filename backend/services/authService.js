import crypto from 'crypto';
import nodemailer from 'nodemailer';
import {
  hashPasswordWithSalt,
  verifyPasswordWithSalt,
  generateJWT,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/hashing.js';
import { encrypt, decrypt } from '../utils/encryption.js';
import { encodeBase64URL, decodeBase64URL } from '../utils/encoding.js';
import { UserDB } from '../db/userDB.js';

/**
 * AUTH SERVICE
 * Handles authentication logic including single-factor and multi-factor authentication
 */

/**
 * Generates OTP (One-Time Password)
 * @param {number} length - Length of OTP
 * @returns {string} - Generated OTP
 */
const generateOTP = (length = 6) => {
  return crypto.randomInt(0, Math.pow(10, length)).toString().padStart(length, '0');
};

/**
 * Generates email verification code
 * @returns {string} - Verification code
 */
const generateEmailCode = () => {
  return encodeBase64URL(crypto.randomBytes(3).toString('hex'));
};

/**
 * Configure Nodemailer for Gmail SMTP
 * Use environment variables: GMAIL_USER and GMAIL_APP_PASSWORD
 */
const createEmailTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER || 'your-email@gmail.com',
      pass: process.env.GMAIL_APP_PASSWORD || 'your-app-password',
    },
  });
};

/**
 * Sends OTP via email (real implementation)
 */
const sendOTPEmail = async (email, otp) => {
  try {
    // If email is not configured, log OTP to console for demo
    if (!process.env.GMAIL_USER || process.env.GMAIL_USER === 'your-email@gmail.com') {
      console.log('\n========================================');
      console.log('[DEMO MODE] OTP for email:', email);
      console.log('[DEMO MODE] OTP Code:', otp);
      console.log('========================================\n');
      return { success: true, message: `OTP: ${otp} (logged to console)` };
    }

    const transporter = createEmailTransporter();
    
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'Your OTP for Placement Portal Login',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto;">
          <h2 style="color: #333;">Secure Login Verification</h2>
          <p>Your One-Time Password (OTP) is:</p>
          <div style="background: #f0f0f0; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <h1 style="color: #007bff; letter-spacing: 5px; margin: 0;">${otp}</h1>
          </div>
          <p style="color: #666; font-size: 14px;">This OTP will expire in 10 minutes.</p>
          <p style="color: #666; font-size: 14px;">If you did not request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">© 2026 Placement Portal. All rights reserved.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`[EMAIL SERVICE] OTP sent to ${email}`);
    return { success: true, message: `OTP sent to ${email}` };
  } catch (error) {
    console.error('Error sending OTP email:', error.message);
    // Fallback: log OTP to console if email fails
    console.log('\n========================================');
    console.log('[FALLBACK] OTP for email:', email);
    console.log('[FALLBACK] OTP Code:', otp);
    console.log('========================================\n');
    return { success: true, message: `OTP: ${otp} (email failed, check console)` };
  }
};

/**
 * Sends email verification code
 */
const sendVerificationEmail = async (email, code) => {
  try {
    // If email is not configured, log code to console for demo
    if (!process.env.GMAIL_USER || process.env.GMAIL_USER === 'your-email@gmail.com') {
      console.log('\n========================================');
      console.log('[DEMO MODE] Email verification for:', email);
      console.log('[DEMO MODE] Verification Code:', code);
      console.log('========================================\n');
      return { success: true, message: `Code: ${code} (logged to console)` };
    }

    const transporter = createEmailTransporter();
    
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'Email Verification - Placement Portal',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto;">
          <h2 style="color: #333;">Email Verification Required</h2>
          <p>Your email verification code is:</p>
          <div style="background: #f0f0f0; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <h1 style="color: #28a745; letter-spacing: 3px; margin: 0;">${code}</h1>
          </div>
          <p style="color: #666; font-size: 14px;">This code will expire in 30 minutes.</p>
          <p style="color: #666; font-size: 14px;">If you did not request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          <p style="color: #999; font-size: 12px;">© 2026 Placement Portal. All rights reserved.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`[EMAIL SERVICE] Verification code sent to ${email}`);
    return { success: true, message: `Code sent to ${email}` };
  } catch (error) {
    console.error('Error sending verification email:', error.message);
    // Fallback: log code to console if email fails
    console.log('\n========================================');
    console.log('[FALLBACK] Email verification for:', email);
    console.log('[FALLBACK] Verification Code:', code);
    console.log('========================================\n');
    return { success: true, message: `Code logged to console (email failed)` };
  }
};

/**
 * SINGLE-FACTOR AUTHENTICATION
 * Email + Password based login
 */
export const singleFactorLogin = async (email, password) => {
  const user = UserDB.findByEmail(email);

  if (!user) {
    throw new Error('User not found');
  }

  // Check if email is verified
  if (!user.emailVerified) {
    throw new Error('Please verify your email before logging in');
  }

  // Verify password
  const isValidPassword = verifyPasswordWithSalt(
    password,
    user.passwordSalt,
    user.passwordHash
  );

  if (!isValidPassword) {
    throw new Error('Invalid password');
  }

  // Return user and tokens (without MFA)
  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      mfaEnabled: user.mfaEnabled,
    },
    requiresMFA: user.mfaEnabled,
  };
};

/**
 * MULTI-FACTOR AUTHENTICATION - OTP METHOD
 * Sends OTP to user's email
 */
export const sendMFAOTP = async (email) => {
  const user = UserDB.findByEmail(email);

  if (!user) {
    throw new Error('User not found');
  }

  if (!user.mfaEnabled || user.mfaMethod !== 'otp') {
    throw new Error('OTP not enabled for this user');
  }

  // Generate and store OTP
  const otp = generateOTP();
  UserDB.storeOTP(email, otp);

  // Send OTP via email
  await sendOTPEmail(email, otp);

  return {
    success: true,
    message: 'OTP sent to your email',
    expiresIn: '10 minutes',
  };
};

/**
 * MULTI-FACTOR AUTHENTICATION - EMAIL CODE METHOD
 * Sends verification code to email
 */
export const sendMFAEmailCode = async (email) => {
  const user = UserDB.findByEmail(email);

  if (!user) {
    throw new Error('User not found');
  }

  if (!user.mfaEnabled || user.mfaMethod !== 'email') {
    throw new Error('Email verification not enabled for this user');
  }

  // Generate and store verification code
  const code = generateEmailCode();
  UserDB.storeEmailCode(email, code);

  // Send verification code via email
  await sendVerificationEmail(email, code);

  return {
    success: true,
    message: 'Verification code sent to your email',
    expiresIn: '30 minutes',
  };
};

/**
 * Verifies OTP for MFA
 */
export const verifyMFAOTP = async (email, otp) => {
  const result = UserDB.verifyOTP(email, otp);

  if (!result.valid) {
    throw new Error(result.message);
  }

  const user = UserDB.findByEmail(email);

  // Generate JWT token with MFA verified flag
  const token = generateJWT({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    mfaVerified: true,
  });

  const refreshToken = generateRefreshToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    token,
    refreshToken,
    expiresIn: '7 days',
  };
};

/**
 * Verifies email code for MFA
 */
export const verifyMFAEmailCode = async (email, code) => {
  const result = UserDB.verifyEmailCode(email, code);

  if (!result.valid) {
    throw new Error(result.message);
  }

  const user = UserDB.findByEmail(email);

  const token = generateJWT({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    mfaVerified: true,
  });

  const refreshToken = generateRefreshToken(user.id);

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    token,
    refreshToken,
    expiresIn: '7 days',
  };
};

/**
 * Registers new user with password hashing
 * Email is automatically verified so user can login immediately
 */
export const registerUser = async (userData) => {
  const { email, password, name, phone, studentId, role = 'student' } = userData;

  // Check if user already exists
  if (UserDB.findByEmail(email)) {
    throw new Error('User already exists with this email');
  }

  // Hash password with salt
  const { salt, hash } = hashPasswordWithSalt(password);

  // Create user in database with email auto-verified
  // This allows users to login immediately after registration
  const newUser = UserDB.createUser({
    email,
    name,
    phone,
    studentId,
    role,
    passwordHash: hash,
    passwordSalt: salt,
    emailVerified: true, // Auto-verified - user can login immediately
  });

  return {
    success: true,
    message: 'Registration successful! You can now login with your credentials.',
    email: email,
    userId: newUser.id,
  };
};

/**
 * Refreshes JWT token
 */
export const refreshToken = async (refreshToken) => {
  // Check if token is revoked
  if (UserDB.isTokenRevoked(refreshToken)) {
    throw new Error('Token has been revoked');
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const user = UserDB.findById(decoded.userId);

    if (!user) {
      throw new Error('User not found');
    }

    const newToken = generateJWT({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      mfaVerified: true,
    });

    return {
      token: newToken,
      expiresIn: '7 days',
    };
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
};

/**
 * Logout (revokes refresh token)
 */
export const logout = async (refreshToken) => {
  UserDB.revokeRefreshToken(refreshToken);
  return { message: 'Logged out successfully' };
};

/**
 * Changes user password
 */
export const changePassword = async (userId, oldPassword, newPassword) => {
  const user = UserDB.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  // Verify old password
  const isValid = verifyPasswordWithSalt(
    oldPassword,
    user.passwordSalt,
    user.passwordHash
  );

  if (!isValid) {
    throw new Error('Invalid old password');
  }

  // Hash new password
  const { salt, hash } = hashPasswordWithSalt(newPassword);

  // Update user
  UserDB.updateUser(userId, {
    passwordHash: hash,
    passwordSalt: salt,
  });

  return { message: 'Password changed successfully' };
};

/**
 * Verifies registration OTP and marks email as verified
 * Called after user receives OTP during registration
 */
export const verifyRegistrationOTP = async (email, otp) => {
  const result = UserDB.verifyOTP(email, otp);

  if (!result.valid) {
    throw new Error(result.message);
  }

  // Mark email as verified
  UserDB.updateUser(
    UserDB.findByEmail(email).id,
    { emailVerified: true }
  );

  return {
    success: true,
    message: 'Email verified successfully! You can now login with your credentials.',
  };
};

export default {
  singleFactorLogin,
  sendMFAOTP,
  sendMFAEmailCode,
  verifyMFAOTP,
  verifyMFAEmailCode,
  registerUser,
  refreshToken,
  logout,
  changePassword,
};
