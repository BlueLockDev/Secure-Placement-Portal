/**
 * IN-MEMORY USER DATABASE
 * For production, replace with PostgreSQL/MongoDB
 * Stores users with hashed passwords
 */

let users = [
  {
    id: 'admin_001',
    name: 'Admin User',
    email: 'admin@portal.com',
    role: 'admin',
    passwordHash: null,
    passwordSalt: null,
    mfaEnabled: true,
    mfaMethod: 'otp',
    mfaSecret: null,
    emailVerified: false,
    resume: null,
    resumePath: null,
    createdAt: new Date(),
  },
  {
    id: 'recruiter_001',
    name: 'Recruiter User',
    email: 'recruiter@company.com',
    role: 'recruiter',
    passwordHash: null,
    passwordSalt: null,
    mfaEnabled: true,
    mfaMethod: 'otp',
    mfaSecret: null,
    emailVerified: false,
    resume: null,
    resumePath: null,
    createdAt: new Date(),
  },
  {
    id: 'student_001',
    name: 'Student User',
    email: 'student@student.com',
    role: 'student',
    passwordHash: null,
    passwordSalt: null,
    mfaEnabled: true,
    mfaMethod: 'otp',
    mfaSecret: null,
    emailVerified: false,
    resume: null,
    resumePath: null,
    createdAt: new Date(),
  },
];

let otpStore = {}; // Stores { email: { code, expiresAt, attempts } }
let emailVerificationStore = {}; // Stores { email: { code, expiresAt } }
let refreshTokenStore = []; // Stores revoked refresh tokens

export const UserDB = {
  /**
   * Find user by email
   */
  findByEmail: (email) => {
    return users.find((user) => user.email === email);
  },

  /**
   * Find user by ID
   */
  findById: (id) => {
    return users.find((user) => user.id === id);
  },

  /**
   * Find user by email or ID
   */
  findUser: (identifier) => {
    return users.find(
      (user) => user.email === identifier || user.id === identifier
    );
  },

  /**
   * Create new user
   */
  createUser: (userData) => {
    const newUser = {
      id: `user_${Date.now()}`,
      ...userData,
      mfaEnabled: true,
      mfaMethod: 'otp',
      mfaSecret: null,
      emailVerified: userData.emailVerified || false,
      resume: null,
      resumePath: null,
      createdAt: new Date(),
    };
    users.push(newUser);
    return newUser;
  },

  /**
   * Update user
   */
  updateUser: (id, updates) => {
    const userIndex = users.findIndex((user) => user.id === id);
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      return users[userIndex];
    }
    return null;
  },

  /**
   * Get all users
   */
  getAllUsers: () => {
    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      mfaEnabled: user.mfaEnabled,
      createdAt: user.createdAt,
    }));
  },

  /**
   * Delete user
   */
  deleteUser: (id) => {
    const index = users.findIndex((user) => user.id === id);
    if (index !== -1) {
      users.splice(index, 1);
      return true;
    }
    return false;
  },

  /**
   * Store OTP
   */
  storeOTP: (email, code, expiresIn = 10) => {
    otpStore[email] = {
      code,
      expiresAt: new Date(Date.now() + expiresIn * 60 * 1000),
      attempts: 0,
    };
  },

  /**
   * Verify OTP
   */
  verifyOTP: (email, code) => {
    const otp = otpStore[email];
    if (!otp) {
      return { valid: false, message: 'OTP not found' };
    }

    if (otp.expiresAt < new Date()) {
      delete otpStore[email];
      return { valid: false, message: 'OTP expired' };
    }

    if (otp.attempts >= 3) {
      delete otpStore[email];
      return { valid: false, message: 'Too many attempts. Request new OTP.' };
    }

    if (otp.code !== code) {
      otp.attempts++;
      return { valid: false, message: 'Invalid OTP' };
    }

    delete otpStore[email];
    return { valid: true, message: 'OTP verified' };
  },

  /**
   * Store email verification code
   */
  storeEmailCode: (email, code, expiresIn = 30) => {
    emailVerificationStore[email] = {
      code,
      expiresAt: new Date(Date.now() + expiresIn * 60 * 1000),
    };
  },

  /**
   * Verify email code
   */
  verifyEmailCode: (email, code) => {
    const verification = emailVerificationStore[email];
    if (!verification) {
      return { valid: false, message: 'Code not found' };
    }

    if (verification.expiresAt < new Date()) {
      delete emailVerificationStore[email];
      return { valid: false, message: 'Code expired' };
    }

    if (verification.code !== code) {
      return { valid: false, message: 'Invalid code' };
    }

    delete emailVerificationStore[email];
    return { valid: true, message: 'Email verified' };
  },

  /**
   * Store revoked refresh token
   */
  revokeRefreshToken: (token) => {
    refreshTokenStore.push({
      token,
      revokedAt: new Date(),
    });
  },

  /**
   * Check if refresh token is revoked
   */
  isTokenRevoked: (token) => {
    return refreshTokenStore.some((t) => t.token === token);
  },

  /**
   * Clear expired OTPs (cleanup)
   */
  clearExpiredOTPs: () => {
    Object.keys(otpStore).forEach((email) => {
      if (otpStore[email].expiresAt < new Date()) {
        delete otpStore[email];
      }
    });
  },
};

export default UserDB;
