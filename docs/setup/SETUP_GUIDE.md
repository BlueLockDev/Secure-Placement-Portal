# 🚀 BACKEND SETUP & QUICK START GUIDE

## Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- npm or yarn
- Git (optional)

## Installation Steps

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

This installs:
- `express` - Web framework
- `cors` - Cross-origin requests
- `dotenv` - Environment variables
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT tokens
- `nodemailer` - Email sending
- `crypto` - Encryption (built-in)
- `qrcode` - QR code generation
- `uuid` - Unique IDs

### 3. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# OR Production mode
npm start
```

**Expected Output:**
```
╔════════════════════════════════════════════════════════╗
║  🔐 SECURE PLACEMENT PORTAL BACKEND                   ║
║  ✅ Server running on http://localhost:5000           ║
╚════════════════════════════════════════════════════════╝
```

---

## Quick Test

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-27T10:00:00Z",
  "environment": "development"
}
```

### Test 2: Security Features Info
```bash
curl http://localhost:5000/api/security
```

---

## API Usage Examples

### 1. Register New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!",
    "name": "John Doe"
  }'
```

**Response:**
```json
{
  "user": {
    "id": "user_1234567890",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student"
  },
  "message": "User registered successfully"
}
```

---

### 2. Login (Single-Factor)

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@student.com",
    "password": "student123"
  }'
```

**Response:**
```json
{
  "message": "Please complete MFA verification",
  "requiresMFA": true,
  "mfaMethod": "otp",
  "email": "student@student.com"
}
```

---

### 3. Send OTP for MFA

```bash
curl -X POST http://localhost:5000/api/auth/mfa/send-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@student.com"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent to your email",
  "expiresIn": "10 minutes"
}
```

**Note:** In development, OTP is logged to console. In production, integrate email service.

---

### 4. Verify OTP & Get JWT Token

```bash
curl -X POST http://localhost:5000/api/auth/mfa/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@student.com",
    "otp": "123456"
  }'
```

**Response:**
```json
{
  "message": "MFA verification successful",
  "user": {
    "id": "student_001",
    "email": "student@student.com",
    "name": "Student User",
    "role": "student"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": "7 days"
}
```

---

### 5. Access Protected Route with Token

```bash
curl -X GET http://localhost:5000/api/applications \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Response (Student):**
```json
{
  "applications": [
    {
      "id": "APP001",
      "studentId": "student_001",
      "position": "Software Engineer",
      "company": "Tech Corp",
      "status": "under_review"
    }
  ],
  "total": 1
}
```

---

### 6. Test ACL - Try Unauthorized Access

```bash
# Student trying to access admin config
curl -X GET http://localhost:5000/api/system/config \
  -H "Authorization: Bearer <STUDENT_TOKEN>"
```

**Response (Expected Failure):**
```json
{
  "error": "Forbidden",
  "message": "User role 'student' does not have READ permission on SystemConfig"
}
```

---

## Demo Credentials

### Built-in Test Users

| Role | Email | Password | MFA | OTP |
|------|-------|----------|-----|-----|
| Admin | admin@portal.com | Kj@9mL#pQx$2vN8wRt5!bZ | OTP | 123456 |
| Recruiter | recruiter@company.com | Bz@4dF#sG7$hY2jK9p3!mX | Email | 123456 |
| Student | student@student.com | student123 | OTP | 123456 |

**Note:** OTP and email code are simulated. In production, implement actual email sending.

---

## Project Structure

```
backend/
├── server.js                 # Main server file
├── package.json              # Dependencies
├── .env                      # Environment variables
│
├── middleware/
│   └── auth.js              # Authentication middleware
│
├── services/
│   └── authService.js       # Auth logic & MFA
│
├── routes/
│   ├── auth.js              # Auth endpoints
│   └── applications.js      # Application endpoints
│
├── utils/
│   ├── encryption.js        # AES-256 encryption
│   ├── hashing.js           # PBKDF2 hashing & JWT
│   ├── encoding.js          # Base64, Base64URL encoding
│   └── acl.js               # Access Control List
│
├── db/
│   └── userDB.js            # In-memory user database
│
├── SECURITY_DOCUMENTATION.md # Full security guide
└── ACL_MATRIX.md            # Access Control Matrix

frontend/
├── src/
│   ├── context/AuthContext.tsx
│   ├── pages/
│   ├── components/
│   └── ...
```

---

## Environment Variables (.env)

```bash
# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRE=30d

# Encryption
ENCRYPTION_KEY=abcdefghijklmnopqrstuvwxyz123456

# Email (for OTP sending)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# CORS
CORS_ORIGIN=http://localhost:5173
```

### Generate Secure Secrets

```bash
# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate encryption key
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Security Testing Checklist

### ✅ Authentication Tests
- [ ] Register new user with weak password → validation
- [ ] Login with wrong password → error
- [ ] Login with valid credentials → receives OTP
- [ ] Verify OTP with wrong code → error
- [ ] Verify OTP with correct code → receives JWT
- [ ] Use expired JWT → 403 Forbidden

### ✅ Authorization Tests
- [ ] Student accesses own application → success
- [ ] Student accesses other student's app → denied
- [ ] Recruiter tries to approve application → denied
- [ ] Admin approves application → success
- [ ] Admin accesses system config → success
- [ ] Non-admin accesses config → denied

### ✅ Encryption Tests
- [ ] Resume data encrypted in database
- [ ] Decrypt encrypted data correctly
- [ ] Tampered encrypted data → error

### ✅ Hashing Tests
- [ ] Password hashed with salt
- [ ] Same password → different hash each time
- [ ] Password verification works
- [ ] Wrong password → verification fails

### ✅ Digital Signatures Tests
- [ ] Admin action signed
- [ ] Tampered signature → verification fails
- [ ] Replay old signature → fails (used in audit log)

---

## Troubleshooting

### Error: "Cannot find module 'cookie-parser'"

```bash
npm install cookie-parser
```

### Error: "ENOENT: no such file or directory, open '.env'"

```bash
# Create .env file from example
cp .env.example .env
# OR create manually with variables above
```

### Error: "Port 5000 already in use"

```bash
# Change PORT in .env or kill process
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>
```

### OTP Not Appearing in Email

In development, OTP is logged to console:
```
[EMAIL SERVICE] OTP sent to student@student.com: 123456
```

Check your terminal output. In production, configure email service.

---

## Frontend Integration

### 1. Update Frontend API Calls

Replace hardcoded auth logic with API calls:

```javascript
// Old (frontend-only):
const result = await login(email, password);

// New (with backend):
const response = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

### 2. Store JWT Token

```javascript
// Save JWT from login response
localStorage.setItem('token', response.token);

// Use in requests
fetch('/api/applications', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
})
```

### 3. Handle Token Expiration

```javascript
// Check token validity before each request
const response = await fetch('/api/auth/verify-token', {
  headers: { 'Authorization': `Bearer ${token}` }
});

if (response.status === 403) {
  // Token expired, redirect to login
  window.location.href = '/login';
}
```

---

## Production Deployment

1. **Use Real Database:** PostgreSQL/MongoDB instead of in-memory
2. **Enable HTTPS:** Use valid SSL certificate
3. **Environment Secrets:** Store in secure vault (AWS Secrets Manager, etc.)
4. **Rate Limiting:** Add rate limiter middleware
5. **Monitoring:** Set up logging and alerting
6. **Email Service:** Integrate SendGrid/AWS SES for OTP
7. **Database Backup:** Implement daily backups
8. **Security Headers:** Add CORS, HSTS, CSP headers

---

## Support & Documentation

- **Security Guide:** See `SECURITY_DOCUMENTATION.md`
- **ACL Details:** See `ACL_MATRIX.md`
- **API Tests:** Use Postman collection (coming soon)

---

**Happy Coding! 🔐**
