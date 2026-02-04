import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { hashPasswordWithSalt } from './utils/hashing.js';
import { UserDB } from './db/userDB.js';
import authRoutes from './routes/auth.js';
import applicationRoutes from './routes/applications.js';
import resumeRoutes from './routes/resumes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize demo accounts with hashed passwords
const initializeDemoAccounts = () => {
  console.log('[INIT] Initializing demo accounts...');
  
  const demoAccounts = [
    { email: 'admin@portal.com', password: 'Demo@123456', role: 'admin' },
    { email: 'recruiter@company.com', password: 'Demo@123456', role: 'recruiter' },
    { email: 'student@student.com', password: 'Demo@123456', role: 'student' },
  ];

  demoAccounts.forEach((account) => {
    const existingUser = UserDB.findByEmail(account.email);
    if (existingUser && existingUser.passwordHash) {
      console.log(`[INIT] Demo account ${account.email} already initialized`);
      return;
    }

    const { salt, hash } = hashPasswordWithSalt(account.password);
    UserDB.updateUser(
      UserDB.findByEmail(account.email).id,
      {
        passwordHash: hash,
        passwordSalt: salt,
        emailVerified: true,
      }
    );
    console.log(`[INIT] ✓ Demo account initialized: ${account.email}`);
  });
};

// Initialize demo accounts on startup
initializeDemoAccounts();

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cookieParser());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/resumes', resumeRoutes);

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'Server is running',
    timestamp: new Date(),
    environment: process.env.NODE_ENV,
  });
});

/**
 * Security info endpoint (for demonstration)
 */
app.get('/api/security', (req, res) => {
  res.status(200).json({
    security: {
      authentication: {
        methods: [
          'Single-Factor: Email + Password with hashing',
          'Multi-Factor: OTP (One-Time Password)',
          'Multi-Factor: Email Verification Code',
        ],
        passwordHashing: 'PBKDF2 with SHA-512 (100,000 iterations)',
        tokenType: 'JWT (JSON Web Tokens)',
      },
      authorization: {
        model: 'Role-Based Access Control (RBAC) + Access Control List (ACL)',
        roles: ['student', 'recruiter', 'admin'],
        resources: [
          'ApplicationForm',
          'StudentProfile',
          'ApplicationReview',
          'SystemConfig',
          'UserManagement',
          'RecruitmentDashboard',
        ],
      },
      encryption: {
        method: 'AES-256-CBC (Advanced Encryption Standard)',
        keyExchange: 'RSA-2048 (Asymmetric)',
        dataEncrypted: ['Resume data', 'Personal information'],
      },
      digitalSignatures: {
        method: 'HMAC-SHA256',
        purpose: 'Data integrity and authenticity verification',
        usage: ['Application submissions', 'Admin actions', 'Audit logs'],
      },
      encoding: {
        methods: ['Base64', 'Base64URL', 'Hexadecimal'],
        usage: ['Secure token generation', 'Data transmission'],
      },
    },
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.path} not found`,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║  🔐 SECURE PLACEMENT PORTAL BACKEND                   ║
║  ✅ Server running on http://localhost:${PORT}        ║
╚════════════════════════════════════════════════════════╝

📊 SECURITY FEATURES IMPLEMENTED:
  ✓ Single & Multi-Factor Authentication (Password + OTP/Email)
  ✓ Password Hashing with Salt (PBKDF2-SHA512)
  ✓ JWT Tokens with Digital Signatures
  ✓ AES-256 Encryption for sensitive data
  ✓ HMAC-SHA256 Digital Signatures
  ✓ Role-Based Access Control (RBAC)
  ✓ Access Control List (ACL)
  ✓ Base64/Base64URL Encoding
  ✓ Secure Token Generation
  ✓ Refresh Token Management

🔑 API ENDPOINTS:
  Auth:
    POST   /api/auth/register              - Register new user
    POST   /api/auth/login                 - Single-factor login
    POST   /api/auth/mfa/send-otp          - Send OTP
    POST   /api/auth/mfa/send-email-code   - Send email code
    POST   /api/auth/mfa/verify-otp        - Verify OTP & get token
    POST   /api/auth/mfa/verify-email-code - Verify email & get token
    POST   /api/auth/change-password       - Change password
    POST   /api/auth/logout                - Logout & revoke token
    GET    /api/auth/verify-token          - Verify JWT token

  Applications:
    GET    /api/applications               - List applications
    POST   /api/applications/submit        - Submit application
    GET    /api/applications/:id           - Get application details
    PUT    /api/applications/:id/approve   - Approve application (admin)

  Security:
    GET    /api/health                     - Health check
    GET    /api/security                   - Security features info
  `);
});

export default app;
