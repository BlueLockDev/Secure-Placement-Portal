# 🔐 Secure Placement Portal

[![Security](https://img.shields.io/badge/Security-12%20Principles-green.svg)](docs/security/SECURITY_OVERVIEW.md)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-blue.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61dafb.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6.svg)](https://www.typescriptlang.org/)

> A production-grade placement management system implementing **12 enterprise security principles** with authentication, authorization, encryption, and comprehensive audit logging.

## 🌟 Key Features

### Security Implementation
- ✅ **Multi-Factor Authentication** (Email OTP + Verification Codes)
- ✅ **Role-Based Access Control** (RBAC) with granular permissions
- ✅ **AES-256 Encryption** for sensitive data
- ✅ **RSA Digital Signatures** for data integrity
- ✅ **PBKDF2 Password Hashing** (100K iterations)
- ✅ **JWT Token Management** with secure cookies
- ✅ **CSRF Protection** with double-submit cookies
- ✅ **Input Validation** and sanitization
- ✅ **SQL Injection Prevention** with parameterized queries
- ✅ **XSS Protection** with CSP headers
- ✅ **Secure File Upload** with validation
- ✅ **Audit Logging** for all critical operations

### Application Features
- 📝 Student application management
- 📄 Resume upload and processing
- 👥 Multi-role dashboard (Student/Recruiter/Admin)
- 🔔 Real-time email notifications
- 📊 Application tracking and status updates
- 🎯 Access control matrix enforcement

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/BlueLockDev/Secure-Placement-Portal.git
cd Secure-Placement-Portal

# Install all dependencies
npm run install:all

# Set up environment variables
cp backend/.env.example backend/.env
# Edit backend/.env with your configuration

# Start development servers
npm run dev
```

**Access the application:**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Demo Accounts
```
Admin:     admin@portal.com / Demo@123456
Recruiter: recruiter@company.com / Demo@123456
Student:   student@student.com / Demo@123456
```

## 📁 Project Structure

```
cyber_labeval_project/
├── backend/              # Express.js backend
│   ├── db/              # In-memory databases
│   ├── middleware/      # Auth & validation middleware
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic
│   ├── utils/           # Security utilities (ACL, encryption, hashing)
│   └── uploads/         # File storage
├── project/             # React + TypeScript frontend
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── pages/       # Route pages
│       └── context/     # Global state management
└── docs/                # Comprehensive documentation
    ├── security/        # Security implementation docs
    ├── evaluation/      # Testing & demo guides
    ├── setup/           # Installation guides
    └── reference/       # API & ACL reference

```

## 📚 Documentation

### 🚀 Getting Started
- [Quick Start Guide](docs/setup/QUICK_START.md) - Get running in 2 minutes
- [Setup Guide](docs/setup/SETUP_GUIDE.md) - Detailed installation
- [Evaluation Guide](explanation/START_HERE_EVALUATION.md) - For reviewers

### 🔐 Security Documentation
- [Security Overview](docs/security/SECURITY_OVERVIEW.md) - High-level summary
- [Implementation Details](docs/security/SECURITY_DOCUMENTATION.md) - Technical deep-dive
- [Security Visual Guide](docs/security/SECURITY_QUICK_VISUAL.md) - Diagrams

### 📋 Testing & Demo
- [Demo Test Cases](docs/evaluation/DEMO_TEST_CASES.md) - 12 security tests
- [Feature Guide](docs/evaluation/FEATURE_EXPLANATION_GUIDE.md) - How to demonstrate

### 🛠️ Reference
- [Quick Reference](docs/reference/QUICK_REFERENCE.md) - Cheat sheet
- [ACL Matrix](docs/reference/ACL_MATRIX.md) - Permission matrix
- [File Manifest](docs/reference/FILES_MANIFEST.md) - File descriptions

## 🔒 Security Principles Implemented

| # | Principle | Implementation |
|---|-----------|----------------|
| 1 | **Authentication** | Single + Multi-factor (OTP) |
| 2 | **Authorization** | RBAC + ACL with 3 roles, 6 resources |
| 3 | **Encryption** | AES-256-CBC for data at rest |
| 4 | **Hashing** | PBKDF2-HMAC-SHA512 (100K iterations) |
| 5 | **Digital Signatures** | RSA-2048 for data integrity |
| 6 | **Encoding** | Base64URL for safe data transmission |
| 7 | **Token Management** | JWT with secure HttpOnly cookies |
| 8 | **CSRF Protection** | Double-submit cookie pattern |
| 9 | **Input Validation** | Joi schemas + sanitization |
| 10 | **SQL Injection Prevention** | Parameterized queries |
| 11 | **XSS Prevention** | CSP headers + output encoding |
| 12 | **Secure File Upload** | Type/size validation + secure storage |

[See detailed implementation →](docs/security/SECURITY_DOCUMENTATION.md)

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Authentication:** JWT, PBKDF2, OTP
- **Email:** Nodemailer (Gmail SMTP)
- **File Upload:** Multer
- **Security:** Crypto (AES-256, RSA-2048)

### Frontend
- **Framework:** React 18
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **Build Tool:** Vite
- **State Management:** Context API

## 🏗️ Development

```bash
# Run backend only
npm run dev:backend

# Run frontend only
npm run dev:frontend

# Run both (recommended)
npm run dev

# Build for production
npm run build

# Lint code
npm run lint
```

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run with coverage
npm run test:coverage

# E2E tests
npm run test:e2e
```

## 📦 Deployment

### Environment Variables
See [backend/.env.example](backend/.env.example) for all required configuration.

**Critical variables:**
- `JWT_SECRET` - Strong random string (32+ chars)
- `ENCRYPTION_SECRET` - 256-bit encryption key
- `GMAIL_USER` & `GMAIL_APP_PASSWORD` - Email credentials

### Production Build
```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

1. Fork the repository at https://github.com/BlueLockDev/Secure-Placement-Portal
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see [LICENSE](LICENSE) file.

## 👨‍💻 Author

Built as a demonstration of enterprise-grade security implementation in full-stack applications.

## 🙏 Acknowledgments

- [OWASP Top 10](https://owasp.org/www-project-top-ten/) - Security best practices
- [Node.js Crypto](https://nodejs.org/api/crypto.html) - Cryptographic functions
- [JWT.io](https://jwt.io/) - JSON Web Tokens

## 📞 Support

- 📧 Email: your-email@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/BlueLockDev/Secure-Placement-Portal/issues)
- 📖 Docs: [Full Documentation](docs/README.md)

---

⭐ **Star this repo** if you find it helpful!
