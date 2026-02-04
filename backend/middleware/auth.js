import { verifyJWT } from '../utils/hashing.js';

/**
 * AUTHENTICATION MIDDLEWARE
 * Verifies JWT tokens and authenticates users
 */

/**
 * Middleware to verify JWT token and attach user to request
 */
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'No token provided',
    });
  }

  try {
    const decoded = verifyJWT(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      error: 'Forbidden',
      message: 'Invalid or expired token',
    });
  }
};

/**
 * Middleware to check if user has specific role
 * @param {string[]} allowedRoles - Array of allowed roles
 */
export const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.user?.role;

    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `User role '${userRole}' is not authorized. Allowed roles: ${allowedRoles.join(', ')}`,
      });
    }

    next();
  };
};

/**
 * Middleware to check specific permissions using ACL
 * @param {string} resource - Resource being accessed
 * @param {string} action - Action being performed
 */
export const authorizePermission = (resource, action) => {
  return (req, res, next) => {
    const acl = require('../utils/acl.js');

    if (!acl.hasPermission(req.user?.role, resource, action)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `User does not have '${action}' permission on '${resource}'`,
      });
    }

    next();
  };
};

/**
 * Middleware to require MFA verification
 * Only allows requests that have completed MFA
 */
export const requireMFA = (req, res, next) => {
  if (!req.user?.mfaVerified) {
    return res.status(403).json({
      error: 'MFA Required',
      message: 'Please complete MFA verification',
    });
  }

  next();
};

/**
 * Middleware to check MFA status
 * Returns whether user has MFA enabled
 */
export const checkMFAStatus = (req, res, next) => {
  req.mfaRequired = req.user?.mfaEnabled ?? false;
  next();
};

/**
 * Middleware to validate request body
 */
export const validateBody = (requiredFields) => {
  return (req, res, next) => {
    const missing = requiredFields.filter((field) => !req.body[field]);

    if (missing.length > 0) {
      return res.status(400).json({
        error: 'Bad Request',
        message: `Missing required fields: ${missing.join(', ')}`,
      });
    }

    next();
  };
};

export default {
  authenticateToken,
  authorizeRole,
  authorizePermission,
  requireMFA,
  checkMFAStatus,
  validateBody,
};
