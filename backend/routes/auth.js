import express from 'express';
import {
  singleFactorLogin,
  sendMFAOTP,
  sendMFAEmailCode,
  verifyMFAOTP,
  verifyMFAEmailCode,
  registerUser,
  verifyRegistrationOTP,
  refreshToken,
  logout,
  changePassword,
} from '../services/authService.js';
import {
  authenticateToken,
  validateBody,
  checkMFAStatus,
} from '../middleware/auth.js';

const router = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register new user with password hashing and send OTP
 * @access Public
 */
router.post('/register', validateBody(['email', 'password', 'name']), async (req, res) => {
  try {
    const result = await registerUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route POST /api/auth/verify-registration-otp
 * @desc Verify OTP sent during registration
 * @access Public
 */
router.post('/verify-registration-otp', validateBody(['email', 'otp']), async (req, res) => {
  try {
    const { email, otp } = req.body;
    const result = await verifyRegistrationOTP(email, otp);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route POST /api/auth/login
 * @desc Single-factor login (email + password)
 * @access Public
 */
router.post(
  '/login',
  validateBody(['email', 'password']),
  checkMFAStatus,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await singleFactorLogin(email, password);

      // If MFA is enabled, user needs to complete MFA step
      if (result.requiresMFA) {
        return res.status(200).json({
          message: 'Please complete MFA verification',
          requiresMFA: true,
          user: result.user,
          mfaMethod: result.user.mfaMethod,
          email: result.user.email,
        });
      }

      // If no MFA, return tokens directly
      res.status(200).json({
        message: 'Login successful',
        user: result.user,
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
);

/**
 * @route POST /api/auth/mfa/send-otp
 * @desc Send OTP to user's email for MFA
 * @access Public
 */
router.post('/mfa/send-otp', validateBody(['email']), async (req, res) => {
  try {
    const result = await sendMFAOTP(req.body.email);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route POST /api/auth/mfa/send-email-code
 * @desc Send email verification code for MFA
 * @access Public
 */
router.post(
  '/mfa/send-email-code',
  validateBody(['email']),
  async (req, res) => {
    try {
      const result = await sendMFAEmailCode(req.body.email);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

/**
 * @route POST /api/auth/mfa/verify-otp
 * @desc Verify OTP and receive JWT token
 * @access Public
 */
router.post(
  '/mfa/verify-otp',
  validateBody(['email', 'otp']),
  async (req, res) => {
    try {
      const { email, otp } = req.body;
      const result = await verifyMFAOTP(email, otp);

      // Set refresh token in secure httpOnly cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      res.status(200).json({
        message: 'MFA verification successful',
        user: result.user,
        token: result.token,
        expiresIn: result.expiresIn,
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
);

/**
 * @route POST /api/auth/mfa/verify-email-code
 * @desc Verify email code and receive JWT token
 * @access Public
 */
router.post(
  '/mfa/verify-email-code',
  validateBody(['email', 'code']),
  async (req, res) => {
    try {
      const { email, code } = req.body;
      const result = await verifyMFAEmailCode(email, code);

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });

      res.status(200).json({
        message: 'Email verification successful',
        user: result.user,
        token: result.token,
        expiresIn: result.expiresIn,
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
);

/**
 * @route POST /api/auth/refresh-token
 * @desc Get new JWT token using refresh token
 * @access Public
 */
router.post('/refresh-token', async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return res.status(401).json({ error: 'No refresh token' });
    }

    const result = await refreshToken(token);

    res.status(200).json({
      message: 'Token refreshed',
      token: result.token,
      expiresIn: result.expiresIn,
    });
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

/**
 * @route POST /api/auth/logout
 * @desc Logout user (revoke refresh token)
 * @access Private
 */
router.post('/logout', authenticateToken, async (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (token) {
      await logout(token);
    }

    res.clearCookie('refreshToken');
    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * @route POST /api/auth/change-password
 * @desc Change user password
 * @access Private
 */
router.post(
  '/change-password',
  authenticateToken,
  validateBody(['oldPassword', 'newPassword']),
  async (req, res) => {
    try {
      const { oldPassword, newPassword } = req.body;
      const result = await changePassword(req.user.id, oldPassword, newPassword);

      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
);

/**
 * @route GET /api/auth/verify-token
 * @desc Verify if JWT token is valid
 * @access Private
 */
router.get('/verify-token', authenticateToken, (req, res) => {
  res.status(200).json({
    valid: true,
    user: req.user,
  });
});

export default router;
