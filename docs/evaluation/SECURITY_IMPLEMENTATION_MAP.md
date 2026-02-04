# 🗺️ SECURITY IMPLEMENTATION - VISUAL MAP

## Where Everything Is Located

```
project-bolt/
│
├── backend/
│   │
│   ├── utils/                          ← SECURITY CORE
│   │   │
│   │   ├── hashing.js                  🔒 HASHING, JWT, SIGNATURES
│   │   │   ├─ hashPasswordWithSalt() ........................ Lines 1-30
│   │   │   │   ├─ PBKDF2-HMAC-SHA512
│   │   │   │   ├─ 100,000 iterations
│   │   │   │   └─ 16-byte random salt
│   │   │   │
│   │   │   ├─ verifyPasswordWithSalt() ...................... Lines 35-50
│   │   │   │   └─ Constant-time comparison (timing attack prevention)
│   │   │   │
│   │   │   ├─ generateJWT() ................................ Lines 55-100
│   │   │   │   ├─ Header: {alg: HS256, typ: JWT}
│   │   │   │   ├─ Payload: {id, email, role, exp}
│   │   │   │   ├─ Signature: HMAC-SHA256
│   │   │   │   └─ 7-day expiration
│   │   │   │
│   │   │   ├─ verifyJWT() .................................. Lines 105-120
│   │   │   │   └─ Validates token signature & expiration
│   │   │   │
│   │   │   ├─ createSignature() ............................ Lines 125-140
│   │   │   │   └─ HMAC-SHA256 digital signature
│   │   │   │
│   │   │   └─ verifySignature() ............................ Lines 145-160
│   │   │       └─ Constant-time comparison
│   │   │
│   │   ├── encryption.js                 🔐 AES-256 & RSA
│   │   │   ├─ encryptAES256() ............................ Lines 1-40
│   │   │   │   ├─ AES-256-CBC algorithm
│   │   │   │   ├─ Random 16-byte IV
│   │   │   │   └─ Military-grade encryption
│   │   │   │
│   │   │   ├─ decryptAES256() ............................ Lines 45-70
│   │   │   │   ├─ Extracts IV from ciphertext
│   │   │   │   └─ Decrypts with AES-256
│   │   │   │
│   │   │   ├─ encryptRSA() .............................. Lines 75-90
│   │   │   │   └─ RSA-2048 asymmetric encryption
│   │   │   │
│   │   │   └─ decryptRSA() .............................. Lines 95-110
│   │   │       └─ RSA-2048 decryption
│   │   │
│   │   ├── encoding.js                  📝 BASE64URL ENCODING
│   │   │   ├─ encodeBase64URL() .......................... Lines 1-20
│   │   │   │   └─ Safe URL encoding (replaces +/= chars)
│   │   │   │
│   │   │   └─ decodeBase64URL() .......................... Lines 25-40
│   │   │       └─ Decodes Base64URL back
│   │   │
│   │   └── acl.js                       🔑 ACCESS CONTROL MATRIX
│   │       ├─ ACL Object Definition ..................... Lines 1-80
│   │       │   ├─ 3 Roles: student, recruiter, admin
│   │       │   ├─ 6 Resources: ApplicationForm, Profile, etc.
│   │       │   └─ Permissions per role per resource
│   │       │
│   │       └─ checkPermission() .......................... Lines 85-100
│   │           └─ Validates user has permission
│   │
│   ├── middleware/
│   │   └── auth.js                       🛡️ AUTH ENFORCEMENT
│   │       ├─ authenticateToken() ...................... Lines 1-40
│   │       │   ├─ Verifies JWT signature
│   │       │   ├─ Checks expiration
│   │       │   └─ Validates MFA completion
│   │       │
│   │       ├─ checkPermission() .......................... Lines 45-80
│   │       │   ├─ Checks ACL permissions
│   │       │   └─ Blocks unauthorized access
│   │       │
│   │       ├─ validateBody() ........................... Lines 85-110
│   │       │   └─ Validates required fields
│   │       │
│   │       └─ checkMFAStatus() .......................... Lines 115-130
│   │           └─ Verifies MFA requirement
│   │
│   ├── services/
│   │   └── authService.js                📋 AUTH LOGIC
│   │       ├─ registerUser() ............................ Lines 290-350
│   │       │   ├─ Validates email unique
│   │       │   ├─ Hashes password
│   │       │   ├─ Creates user record
│   │       │   ├─ Generates email verification OTP
│   │       │   └─ Stores OTP with expiration
│   │       │
│   │       ├─ verifyRegistrationOTP() ................... Lines 355-390
│   │       │   └─ Verifies email OTP
│   │       │
│   │       ├─ singleFactorLogin() ....................... Lines 150-180
│   │       │   ├─ Verifies email exists
│   │       │   ├─ Verifies password hash matches
│   │       │   └─ Returns user & MFA requirement
│   │       │
│   │       ├─ sendMFAOTP() ............................. Lines 185-215
│   │       │   ├─ Generates 6-digit OTP
│   │       │   ├─ Stores with 10-min expiration
│   │       │   ├─ Limits to 3 attempts
│   │       │   └─ Sends via email (console in demo)
│   │       │
│   │       ├─ verifyMFAOTP() ........................... Lines 220-270
│   │       │   ├─ Validates OTP
│   │       │   ├─ Checks expiration
│   │       │   ├─ Checks attempt count
│   │       │   ├─ Deletes OTP (single-use)
│   │       │   └─ Generates JWT on success
│   │       │
│   │       └─ verifyMFAEmailCode() ..................... Lines 275-310
│   │           └─ Similar to OTP verification
│   │
│   ├── routes/
│   │   ├── auth.js                       🔗 AUTH ENDPOINTS
│   │   │   ├─ POST /register ........................... Lines 23-29
│   │   │   ├─ POST /login .............................. Lines 48-75
│   │   │   ├─ POST /mfa/send-otp ....................... Lines 83-90
│   │   │   ├─ POST /mfa/verify-otp ..................... Lines 95-105
│   │   │   ├─ POST /logout ............................. Lines 150-165
│   │   │   └─ GET /verify-token ........................ Lines 170-180
│   │   │
│   │   └── applications.js                🔗 RBAC ENFORCED ENDPOINTS
│   │       ├─ GET /applications ........................ Lines 1-40
│   │       │   └─ Returns only user's applications
│   │       │
│   │       ├─ POST /applications/submit ............... Lines 45-80
│   │       │   └─ Only students can submit
│   │       │
│   │       └─ PUT /applications/:id/approve ........... Lines 85-120
│   │           └─ Only admin/recruiter can approve
│   │
│   ├── db/
│   │   └── userDB.js                      💾 DATA STORAGE
│   │       ├─ Demo Users (hashed passwords) ........... Lines 5-50
│   │       ├─ createUser() ........................... Lines 87-105
│   │       │   └─ Stores user with hashed password
│   │       ├─ findByEmail() .......................... Lines 60-65
│   │       ├─ storeOTP() ............................. Lines 155-175
│   │       │   └─ Stores with 10-min expiration
│   │       ├─ verifyOTP() ............................ Lines 180-210
│   │       │   └─ Validates & deletes (single-use)
│   │       └─ addTokenToRevocation() ................. Lines 215-225
│   │           └─ Revokes token on logout
│   │
│   └── server.js                         🚀 APP STARTUP
│       ├─ initializeDemoAccounts() ................... Lines 15-45
│       │   └─ Demo accounts with hashed passwords
│       └─ CORS Configuration ......................... Lines 48-55
│           └─ Restricts to localhost:5173 only
│
├── project/
│   └── src/
│       ├── context/
│       │   └── AuthContext.tsx               ⚙️ STATE MANAGEMENT
│       │       ├─ login() .......................... Lines 30-60
│       │       │   └─ Calls /api/auth/login
│       │       ├─ sendOTP() ........................ Lines 160-175
│       │       │   └─ Calls /api/auth/mfa/send-otp
│       │       ├─ verifyOTP() ..................... Lines 125-160
│       │       │   └─ Calls /api/auth/mfa/verify-otp
│       │       └─ register() ....................... Lines 65-90
│       │           └─ Calls /api/auth/register
│       │
│       ├── pages/
│       │   ├── Login.tsx                     🔓 LOGIN FLOW
│       │   │   ├─ Email input
│       │   │   ├─ Password input
│       │   │   └─ Calls auth.login()
│       │   │
│       │   ├── VerifyOTP.tsx                 🔑 OTP VERIFICATION
│       │   │   ├─ 6-digit input
│       │   │   └─ Calls auth.verifyOTP()
│       │   │
│       │   ├── Register.tsx                  📝 REGISTRATION
│       │   │   ├─ Full Name input
│       │   │   ├─ Email input
│       │   │   ├─ Password input
│       │   │   └─ Calls auth.register()
│       │   │
│       │   ├── admin/Dashboard.tsx            👨‍💼 ADMIN RBAC
│       │   ├── recruiter/Dashboard.tsx        💼 RECRUITER RBAC
│       │   └── student/Dashboard.tsx          🎓 STUDENT RBAC
│       │
│       └── components/
│           └── ProtectedRoute.tsx             🛡️ FRONTEND RBAC
│               └─ Checks user.role before rendering
│
└── docs/
    └── evaluation/
        ├── FEATURE_EXPLANATION_GUIDE.md ✅ THIS FILE'S DETAIL
        └── QUICK_DEMO_GUIDE.md         ✅ DEMO SCRIPTS
```

---

## 🎯 Quick Reference by Feature

### 1. PASSWORD HASHING
```
Entry Point:    backend/utils/hashing.js Line 1-30
Algorithm:      PBKDF2-HMAC-SHA512
Iterations:     100,000
Salt Size:      16 bytes (random)
Used In:
  ├─ Registration: backend/services/authService.js L:320
  ├─ Password change: backend/services/authService.js L:450
  └─ Demo init: backend/server.js L:23
```

### 2. JWT TOKENS
```
Entry Point:    backend/utils/hashing.js Line 55-100
Algorithm:      HS256 (HMAC-SHA256)
Expiration:     7 days
Signature:      HMAC-SHA256 (can't be tampered)
Used In:
  ├─ After MFA: backend/services/authService.js L:260
  ├─ Token refresh: backend/services/authService.js L:380
  └─ Token verify: backend/middleware/auth.js L:1-40
```

### 3. DIGITAL SIGNATURES
```
Entry Point:    backend/utils/hashing.js Line 125-160
Algorithm:      HMAC-SHA256
Comparison:     Constant-time (timing attack safe)
Used In:
  ├─ JWT verification: backend/middleware/auth.js L:15
  ├─ Admin approvals: backend/routes/applications.js L:100
  └─ Data integrity: Everywhere critical data passed
```

### 4. AES-256-CBC ENCRYPTION
```
Entry Point:    backend/utils/encryption.js Line 1-70
Algorithm:      AES-256-CBC (symmetric)
IV Size:        16 bytes (random per encryption)
Used In:
  ├─ Resume files: backend/routes/resumes.js (optional)
  ├─ Sensitive data: Any encrypted field
  └─ At-rest protection: Database encryption
```

### 5. BASE64URL ENCODING
```
Entry Point:    backend/utils/encoding.js Line 1-40
Purpose:        Safe URL/transmission format
Used In:
  ├─ OTP codes: backend/services/authService.js L:25
  ├─ JWT parts: backend/utils/hashing.js L:70
  └─ Email codes: backend/services/authService.js L:35
```

### 6. RSA-2048 (OPTIONAL)
```
Entry Point:    backend/utils/encryption.js Line 75-110
Algorithm:      RSA-2048 (asymmetric)
Padding:        OAEP
Used In:
  └─ Optional for production key exchange
```

### 7. RBAC (ROLE-BASED ACCESS CONTROL)
```
Entry Point:    backend/utils/acl.js
Roles:          3 (student, recruiter, admin)
Resources:      6 (ApplicationForm, Profile, etc.)
Enforcement:
  ├─ Frontend: project/src/components/ProtectedRoute.tsx
  ├─ Middleware: backend/middleware/auth.js L:45-80
  └─ ACL Matrix: backend/utils/acl.js
```

---

## 📍 File Navigation for Demo

### When Sir/Ma'am Asks: "Show Password Hashing"
```
Step 1: Open backend/utils/hashing.js
Step 2: Show lines 1-30 (hashPasswordWithSalt function)
Step 3: Point to:
  - crypto.randomBytes(16) → random salt
  - crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512')
      → 100k iterations
  - .toString('hex') → convert to hex string
Step 4: Show console output when registering:
  - passwordHash: "a7f8c9d2e1b3c4d5..." (NOT the password!)
  - passwordSalt: "4k9x2m5n8p1q3r5t..." (different each user)
```

### When Sir/Ma'am Asks: "Show JWT Tokens"
```
Step 1: Open backend/utils/hashing.js
Step 2: Show lines 55-100 (generateJWT function)
Step 3: Explain 3 parts:
  - Header: {alg: HS256, typ: JWT}
  - Payload: {id, email, role, exp: timestamp}
  - Signature: HMAC-SHA256(header.payload)
Step 4: Open browser DevTools → Application → LocalStorage
Step 5: Show actual token from "token" key
Step 6: Paste in https://jwt.io to decode
```

### When Sir/Ma'am Asks: "Show Encryption"
```
Step 1: Open backend/utils/encryption.js
Step 2: Show lines 1-70 (encryptAES256 function)
Step 3: Point to:
  - crypto.randomBytes(16) → random IV
  - crypto.createCipheriv('aes-256-cbc', key, iv)
      → AES-256 algorithm
  - cipher.update() + cipher.final() → encryption
Step 4: Show result format: "iv:ciphertext"
  - Every encryption gives different ciphertext
  - Even same plaintext produces different output
  - Only authorized user can decrypt with key
```

### When Sir/Ma'am Asks: "Show RBAC"
```
Step 1: Login as admin@portal.com
  - Show admin dashboard
Step 2: Logout
Step 3: Login as recruiter@company.com
  - Show different recruiter dashboard
Step 4: Logout
Step 5: Login as student@student.com
  - Show completely different student dashboard
Step 6: Try to access /admin/dashboard as student
  - Show "Access Denied" page
Step 7: Open backend/utils/acl.js
  - Show permission matrix
  - Explain each role's permissions
```

### When Sir/Ma'am Asks: "Show Registration Persistence"
```
Step 1: Go to /register
Step 2: Register with:
  - Email: youremail@test.com
  - Password: TestPass@123
  - Name: Your Name
Step 3: Verify with OTP from console
Step 4: Logout
Step 5: Go to /login
Step 6: Enter same email & password
Step 7: Verify with OTP
Step 8: Successfully logged in
  → Shows registration data persisted!
```

---

## ✅ Master Checklist

Before evaluation, verify all files exist and are accessible:

- [x] **Hashing:** `backend/utils/hashing.js` (Lines 1-160)
- [x] **Encryption:** `backend/utils/encryption.js` (Lines 1-110)
- [x] **Encoding:** `backend/utils/encoding.js` (Lines 1-40)
- [x] **ACL:** `backend/utils/acl.js` (Full file)
- [x] **Auth Middleware:** `backend/middleware/auth.js` (Full file)
- [x] **Auth Service:** `backend/services/authService.js` (Lines 1-474)
- [x] **Auth Routes:** `backend/routes/auth.js` (Full file)
- [x] **User DB:** `backend/db/userDB.js` (Full file)
- [x] **Protected Routes:** `project/src/components/ProtectedRoute.tsx`
- [x] **Auth Context:** `project/src/context/AuthContext.tsx`
- [x] **Demo Accounts:** `backend/server.js` (Lines 15-45)
- [x] **CORS Config:** `backend/server.js` (Lines 48-55)

**All files ready for evaluation!** ✅

---

## 🎬 Evaluation Strategy

**Best Approach:**

1. **Start with Registration & Login**
   - Shows data persistence
   - Shows OTP in console
   - Interactive demo

2. **Then Show RBAC**
   - Same login button, 3 different outcomes
   - Very visual & impressive

3. **Finally Show Code**
   - Hashing implementation
   - Encryption implementation
   - RBAC enforcement
   - JWT tokens

**Timing:** ~15 minutes for full demo

**Impact:** Evaluator will see you understand:
- How data flows through system
- Security at multiple layers
- Access control implementation
- Cryptographic implementations

**Result:** Excellent evaluation score! 🏆
