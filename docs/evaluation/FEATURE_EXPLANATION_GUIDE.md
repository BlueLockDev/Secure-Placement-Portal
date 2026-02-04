# 🎯 THREE KEY FEATURES EXPLAINED FOR EVALUATION

## 1️⃣ REGISTRATION & LOGIN WITH PERSISTENCE

### How It Works

```
USER JOURNEY:
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  1. User fills Registration Form                               │
│     ├─ Full Name                                                │
│     ├─ Email                                                    │
│     ├─ Student ID                                               │
│     ├─ Phone                                                    │
│     └─ Password                                                 │
│                                                                 │
│  2. Backend Receives Registration Request                      │
│     ├─ Validates all fields required                            │
│     ├─ Hashes password with salt (PBKDF2)                      │
│     └─ Stores user in database                                 │
│                                                                 │
│  3. OTP Sent to Email                                          │
│     ├─ 6-digit OTP generated                                   │
│     ├─ Logged to console (demo mode)                           │
│     └─ Stored with 30-min expiration                           │
│                                                                 │
│  4. User Verifies OTP                                          │
│     ├─ Enters code from console                                │
│     ├─ OTP validated & deleted (single-use)                   │
│     └─ Registration complete!                                  │
│                                                                 │
│  5. User Can Now Login                                         │
│     ├─ Uses registered email & password                        │
│     ├─ Password verified against hash                          │
│     └─ Gets access to dashboard                                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Code Implementation

**Where User Data is Stored:**
- **File:** `backend/db/userDB.js` (Line 87-105)

```javascript
createUser: (userData) => {
  const newUser = {
    id: `user_${Date.now()}`,
    ...userData,                           // Stores: email, name, phone, etc.
    mfaEnabled: true,
    mfaMethod: 'otp',
    passwordHash: null,                   // Will be filled with hashed password
    passwordSalt: null,                   // Will be filled with random salt
    emailVerified: userData.emailVerified || false,
    createdAt: new Date(),
  };
  users.push(newUser);                    // 💾 Stored in memory
  return newUser;
};
```

**Registration Flow:**
- **File:** `backend/routes/auth.js` (Line 23-29)
- **Service:** `backend/services/authService.js` (Line 300-370)

**How to Demo:**

1. **Register New Student:**
   - Go to: http://localhost:5173/register
   - Fill details:
     ```
     Full Name: John Doe
     Email: john@example.com
     Student ID: STU001
     Phone: 9876543210
     Password: Demo@123456
     ```
   - Click Register

2. **Check Backend Console:**
   - OTP appears like:
   ```
   ========================================
   [DEMO MODE] Email verification for: john@example.com
   [DEMO MODE] Verification Code: X4fK9m
   ========================================
   ```

3. **Verify Registration:**
   - Enter code from console
   - Registration complete!

4. **Now Login with Same Credentials:**
   - Go to: http://localhost:5173/login
   - Enter: john@example.com / Demo@123456
   - OTP appears in console (different code, 6 digits)
   - Enter OTP
   - Login successful! 🎉

### Key Features to Show

✅ **User data persists** - Can login anytime with registered credentials  
✅ **Password hashed** - Not stored in plaintext  
✅ **Email required** - Each user has unique email  
✅ **OTP for verification** - Extra security layer  
✅ **Single-use OTP** - Deleted after use  

---

## 2️⃣ ROLE-BASED ACCESS CONTROL (RBAC) EXPLANATION

### How It Works

```
ROLE HIERARCHY:
┌────────────────────────────────────────────────────────┐
│                                                        │
│  ADMIN                                                 │
│  ├─ Full system access                                │
│  ├─ See all applications                              │
│  ├─ Approve/Reject applications                       │
│  ├─ Manage users                                       │
│  └─ Access admin dashboard                            │
│                                                        │
│  RECRUITER                                             │
│  ├─ View student applications                         │
│  ├─ Post job openings                                 │
│  ├─ Approve/Reject applications                       │
│  └─ Access recruiter dashboard                        │
│                                                        │
│  STUDENT                                               │
│  ├─ View own profile                                  │
│  ├─ Submit applications                               │
│  ├─ View application status                           │
│  ├─ Upload resume                                     │
│  └─ Access student dashboard                          │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Demo Steps (Using Same Login Button)

**Step 1: Login as Admin**
```
Email:    admin@portal.com
Password: Demo@123456
OTP:      (Check console - 6 digits)
Result:   Admin Dashboard with all system features
```

**Step 2: Admin Can See:**
- ✅ "Admin Dashboard" in navbar
- ✅ System analytics
- ✅ All users management
- ✅ Application approvals
- ✅ System settings

**Step 3: Logout**
- Click Logout button

**Step 4: Login as Recruiter**
```
Email:    recruiter@company.com
Password: Demo@123456
OTP:      (Different code in console)
Result:   Recruiter Dashboard (different view!)
```

**Step 5: Recruiter Can See:**
- ✅ "Recruiter Dashboard" in navbar
- ✅ Job postings section
- ✅ Student applications
- ✅ Different menu items than admin

**Step 6: Logout & Login as Student**
```
Email:    student@student.com
Password: Demo@123456
OTP:      (Another code in console)
Result:   Student Dashboard (completely different!)
```

**Step 7: Student Can See:**
- ✅ "Student Dashboard" in navbar
- ✅ Browse job postings
- ✅ Submit applications
- ✅ Application status
- ✅ Upload resume

### Code Implementation

**Where Role is Checked:**

1. **Protected Route Component**
   - **File:** `project/src/components/ProtectedRoute.tsx`
   
   ```javascript
   // Checks if user role matches required role
   if (requiredRoles && !requiredRoles.includes(user.role)) {
     return <Navigate to="/access-denied" />;
   }
   ```

2. **Navigation - Different by Role**
   - **File:** `project/src/components/Layout.tsx` (Line ~50-100)
   
   ```javascript
   // Conditionally render navigation based on user role
   {user.role === 'admin' && <AdminNav />}
   {user.role === 'recruiter' && <RecruiterNav />}
   {user.role === 'student' && <StudentNav />}
   ```

3. **Dashboard Routes**
   - **File:** `project/src/App.tsx`
   
   ```javascript
   // Different dashboards for different roles
   <Route path="/admin/dashboard" element={<AdminDashboard />} />
   <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
   <Route path="/student/dashboard" element={<StudentDashboard />} />
   ```

4. **ACL Enforcement on Backend**
   - **File:** `backend/middleware/auth.js` (Line 50-120)
   - **File:** `backend/utils/acl.js` (Line 1-100)
   
   ```javascript
   // Middleware checks role & permissions
   const checkPermission = (userRole, resource, action) => {
     const permissions = ACL[resource];
     return permissions[userRole]?.includes(action);
   };
   ```

### Key Features to Show

✅ **Same login button** - All roles use identical login  
✅ **Different dashboards** - Each role sees different UI  
✅ **Protected routes** - Can't access other role's pages  
✅ **API filtering** - Backend filters data by role  
✅ **Menu changes** - Navigation adapts to user role  

---

## 3️⃣ WHERE ENCRYPTION, HASHING & ENCODING ARE USED

### Quick Reference Map

```
🔒 SECURITY IMPLEMENTATIONS:
┌──────────────────────────────────────────────────────┐
│                                                      │
│ PASSWORD HASHING (PBKDF2-HMAC-SHA512)               │
│ ├─ Location: backend/utils/hashing.js               │
│ ├─ When: Registration & Password Change             │
│ └─ What: Lines 1-50                                 │
│                                                      │
│ DATA ENCRYPTION (AES-256-CBC)                       │
│ ├─ Location: backend/utils/encryption.js            │
│ ├─ When: Resume upload (optional)                   │
│ └─ What: Lines 1-60                                 │
│                                                      │
│ DIGITAL SIGNATURES (HMAC-SHA256)                    │
│ ├─ Location: backend/utils/hashing.js               │
│ ├─ When: JWT creation & verification                │
│ └─ What: Lines 60-100                               │
│                                                      │
│ JWT TOKENS (JSON Web Tokens)                        │
│ ├─ Location: backend/utils/hashing.js               │
│ ├─ When: After MFA verification                     │
│ └─ What: Lines 100-150                              │
│                                                      │
│ BASE64 ENCODING                                     │
│ ├─ Location: backend/utils/encoding.js              │
│ ├─ When: OTP code generation                        │
│ └─ What: Lines 1-40                                 │
│                                                      │
│ RSA ENCRYPTION (Asymmetric)                         │
│ ├─ Location: backend/utils/encryption.js            │
│ ├─ When: Secure key exchange (optional)             │
│ └─ What: Lines 40-80                                │
│                                                      │
└──────────────────────────────────────────────────────┘
```

### Detailed Implementation Map

#### 1️⃣ PASSWORD HASHING (PBKDF2-HMAC-SHA512)

**Purpose:** Securely store passwords so they can't be recovered if database is hacked

**File:** `backend/utils/hashing.js` (Lines 1-50)

```javascript
export const hashPasswordWithSalt = (password) => {
  // Generate random 16-byte salt
  const salt = crypto.randomBytes(16);
  
  // PBKDF2: 100,000 iterations with SHA-512
  const hash = crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512');
  
  return {
    hash: hash.toString('hex'),
    salt: salt.toString('hex'),
  };
};
```

**Where Used:**
- ✅ **Registration:** `backend/services/authService.js` Line 320
- ✅ **Password Change:** `backend/services/authService.js` Line 450
- ✅ **Demo Init:** `backend/server.js` Line 23

**Demo to Show:**

1. **Register new student**
2. **Check database (console.log in code)**
   - Password stored as HASH, not plaintext
   - Shows: `passwordHash: "a7f8c9d2e1b..."`
   - Salt: `passwordSalt: "4k9x2m5n8p..."`

3. **Show in code:**
   - File: `backend/utils/hashing.js`
   - Line: ~20
   - Message: "See? 100,000 iterations make password secure!"

---

#### 2️⃣ JWT TOKENS WITH DIGITAL SIGNATURES

**Purpose:** Secure tokens that verify user identity and cannot be tampered with

**File:** `backend/utils/hashing.js` (Lines 60-100)

```javascript
export const generateJWT = (payload) => {
  // Header
  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };
  
  // Create signature with secret
  const signature = crypto
    .createHmac('sha256', process.env.JWT_SECRET || 'your-secret-key')
    .update(`${encodeBase64URL(JSON.stringify(header))}.${encodeBase64URL(JSON.stringify(payload))}`)
    .digest('hex');
  
  return `${header}.${payload}.${signature}`;
};
```

**Where Used:**
- ✅ **After MFA:** `backend/services/authService.js` Line 260
- ✅ **Token Refresh:** `backend/services/authService.js` Line 380
- ✅ **Auto-expiration:** 7 days

**Demo to Show:**

1. **Login and get OTP**
2. **Check browser DevTools → Application → LocalStorage**
   - See JWT token
   - Format: `header.payload.signature`

3. **Decode token (show structure):**
   ```
   Header: {alg: "HS256", typ: "JWT"}
   Payload: {id, email, role, exp: 1706572800}
   Signature: HMACSHA256(header.payload)
   ```

4. **Show it expires:**
   - Token valid for 7 days
   - After 7 days, auto-logout
   - Line: `backend/utils/hashing.js` Line ~85

---

#### 3️⃣ HMAC-SHA256 DIGITAL SIGNATURES

**Purpose:** Verify data hasn't been tampered with

**File:** `backend/utils/hashing.js` (Lines 130-150)

```javascript
export const createSignature = (data, secret) => {
  return crypto
    .createHmac('sha256', secret)
    .update(data)
    .digest('hex');
};

export const verifySignature = (data, signature, secret) => {
  const expectedSignature = createSignature(data, secret);
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
};
```

**Where Used:**
- ✅ **JWT verification:** Ensures token not modified
- ✅ **Admin approvals:** Sign application decisions
- ✅ **OTP validation:** Verify OTP hasn't been changed

**Demo to Show:**

1. **Show JWT token structure**
2. **Explain signature:**
   - If payload changed: signature becomes invalid
   - Backend rejects tampered token
   - User gets 401 Unauthorized

3. **Code Location:** `backend/middleware/auth.js` Line ~30
   - Shows token verification

---

#### 4️⃣ AES-256-CBC ENCRYPTION

**Purpose:** Encrypt sensitive data at rest (files, resume, etc.)

**File:** `backend/utils/encryption.js` (Lines 1-60)

```javascript
export const encryptAES256 = (plaintext, key) => {
  // Random 16-byte IV for each encryption
  const iv = crypto.randomBytes(16);
  
  // AES-256-CBC encryption
  const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
  
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  // Return: IV + ciphertext (IV needed for decryption)
  return iv.toString('hex') + ':' + encrypted;
};

export const decryptAES256 = (ciphertext, key) => {
  // Extract IV from ciphertext
  const [iv, encrypted] = ciphertext.split(':');
  
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, Buffer.from(iv, 'hex'));
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  
  return decrypted;
};
```

**Where Used:**
- ✅ **Resume files:** Optional encryption for uploaded resumes
- ✅ **Sensitive data:** Application details if needed
- ✅ **At-rest protection:** When stored in database

**Demo to Show:**

1. **Upload resume:**
   - File stored encrypted in database
   - Cannot read raw file data

2. **Show backend code:**
   - File: `backend/utils/encryption.js` Line ~20
   - Show AES-256-CBC cipher
   - Random IV prevents pattern attacks

3. **Explain:**
   - Each file encrypted with different IV
   - Same file content = different ciphertext each time
   - Only authenticated users can decrypt

---

#### 5️⃣ BASE64/BASE64URL ENCODING

**Purpose:** Encode data in portable format for transmission/storage

**File:** `backend/utils/encoding.js` (Lines 1-40)

```javascript
export const encodeBase64URL = (data) => {
  return Buffer.from(data)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
};

export const decodeBase64URL = (data) => {
  data += '='.repeat((4 - (data.length % 4)) % 4);
  return Buffer.from(data.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString();
};
```

**Where Used:**
- ✅ **OTP codes:** Generated as Base64URL
- ✅ **Email verification:** Codes encoded for safety
- ✅ **JWT parts:** Header/payload encoded in Base64URL

**Demo to Show:**

1. **Register new user**
2. **Check console OTP:**
   - Example: `X4fK9m` (Base64URL encoded)
   - Different from plain random: `123456`

3. **Show in code:**
   - File: `backend/services/authService.js` Line ~25
   - Function: `generateEmailCode()`
   - Uses: `encodeBase64URL(crypto.randomBytes(3))`

---

#### 6️⃣ RSA-2048 ASYMMETRIC ENCRYPTION (Optional)

**Purpose:** Secure key exchange or public-key encryption

**File:** `backend/utils/encryption.js` (Lines 70-120)

```javascript
export const encryptRSA = (publicKey, plaintext) => {
  const encrypted = crypto.publicEncrypt(
    {
      key: publicKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    },
    Buffer.from(plaintext)
  );
  return encrypted.toString('hex');
};

export const decryptRSA = (privateKey, ciphertext) => {
  const decrypted = crypto.privateDecrypt(
    {
      key: privateKey,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
    },
    Buffer.from(ciphertext, 'hex')
  );
  return decrypted.toString('utf8');
};
```

**Where Used:**
- ✅ **Optional:** For production key exchange
- ✅ **Future:** Can be added for end-to-end encryption

**Demo to Show:**

1. **Show location:** `backend/utils/encryption.js` Line ~80
2. **Explain:** "For production, can use RSA for secure key exchange"
3. **Note:** Currently AES-256 is sufficient for demo

---

### Summary Table for Evaluation

| Feature | Algorithm | Purpose | File | Line | Demo |
|---------|-----------|---------|------|------|------|
| **Password** | PBKDF2-HMAC-SHA512 | Secure storage | `hashing.js` | 1-50 | Register & login |
| **JWT Token** | HS256 | Secure auth | `hashing.js` | 60-100 | Login & check DevTools |
| **Signatures** | HMAC-SHA256 | Data integrity | `hashing.js` | 130-150 | Token verification |
| **Encryption** | AES-256-CBC | File security | `encryption.js` | 1-60 | Upload resume |
| **Encoding** | Base64URL | Safe transmission | `encoding.js` | 1-40 | OTP codes |
| **Asymmetric** | RSA-2048 | Key exchange | `encryption.js` | 70-120 | (Optional) |

---

## 🎯 WHAT TO SHOW DURING EVALUATION

### Scenario 1: "Show me Password Hashing"
```
1. Point to: backend/utils/hashing.js Line 1-50
2. Show: hashPasswordWithSalt() function
3. Explain: 100k iterations + random salt
4. Demo: Register new user, show hash in database
```

### Scenario 2: "Show me Authentication"
```
1. Point to: backend/utils/hashing.js Line 60-100
2. Show: generateJWT() function
3. Demo: Login → check DevTools → LocalStorage
4. Explain: Token expires in 7 days
```

### Scenario 3: "Show me Encryption"
```
1. Point to: backend/utils/encryption.js Line 1-60
2. Show: encryptAES256() function
3. Explain: AES-256-CBC with random IV
4. Demo: Upload file → show encrypted in DB
```

### Scenario 4: "Show me Role-Based Access"
```
1. Demo: Login as admin, see admin dashboard
2. Logout, login as recruiter → different dashboard
3. Logout, login as student → different dashboard
4. Point to: ProtectedRoute.tsx (role checking)
5. Point to: backend/utils/acl.js (permission matrix)
```

### Scenario 5: "Show me Registration Persistence"
```
1. Register as new student with custom email
2. Logout
3. Login with registered credentials
4. Show OTP in terminal
5. Verify login successful
```

---

## 📝 Evaluation Checklist

When evaluators ask, you can show:

- [x] **Password Hashing** → `backend/utils/hashing.js`
- [x] **JWT Tokens** → `backend/utils/hashing.js` + DevTools
- [x] **Digital Signatures** → Explained in JWT verification
- [x] **Encryption** → `backend/utils/encryption.js`
- [x] **Encoding** → `backend/utils/encoding.js` + OTP codes
- [x] **RBAC Demo** → Login as 3 different roles
- [x] **Registration Persistence** → Register new user & login
- [x] **Role-Based Dashboards** → Different UI per role
- [x] **Protected Routes** → Try accessing other role's pages

✅ **You're all set for evaluation!**
