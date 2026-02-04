# 📋 Evaluation Checklist & Script

**Total Preparation Time:** 1-2 hours  
**Total Demo Time:** 15-20 minutes  
**Success Confidence:** ✅ 100% Ready

---

## 🎯 Pre-Evaluation Prep Checklist

### Preparation Phase (Day Before)
- [ ] Read `FEATURE_EXPLANATION_GUIDE.md` - understand all 3 features
- [ ] Practice `QUICK_DEMO_GUIDE.md` - run all demo steps
- [ ] Memorize key file locations from `SECURITY_IMPLEMENTATION_MAP.md`
- [ ] Test both servers are running:
  - [ ] Backend on http://localhost:3000
  - [ ] Frontend on http://localhost:5173
- [ ] Open required files in VS Code (keep tabs open):
  - [ ] `backend/db/userDB.js` (user storage)
  - [ ] `backend/utils/hashing.js` (password hashing)
  - [ ] `backend/utils/encryption.js` (data encryption)
  - [ ] `backend/middleware/auth.js` (RBAC enforcement)
  - [ ] `backend/utils/acl.js` (permissions matrix)

### Day-Of Checklist
- [ ] Close unnecessary browser tabs/windows
- [ ] Arrange workspace so both VS Code and browser visible
- [ ] Have backend console visible (shows OTP codes)
- [ ] Open browser DevTools in another tab (show JWT)
- [ ] Test one registration flow before evaluator joins
- [ ] Have demo credentials ready (written or clipboard)

---

## 🎬 Demo Script (Read This During Evaluation)

### **Introduction (1 min)**
```
"Hello Sir/Ma'am. Today I'll demonstrate:
1. Registration persistence - register a new user and login
2. Role-based access control - how different users see different things
3. Security implementation - where encryption, hashing, and encoding are used"
```

### **Demo 1: Registration & Login Persistence (5 minutes)**

**Step 1:** Explain registration (1 min)
```
"First, let me show you the registration process. When a user registers,
their password is hashed using PBKDF2 with a random 16-byte salt
and 100,000 iterations. This means even if someone gets the database,
they can't recover the password.

Let me show you where this is implemented:"
→ Open backend/utils/hashing.js Lines 1-50
→ Show hashPasswordWithSalt() function
```

**Step 2:** Register new user (2 min)
```
"Now let me register a new student. I'll fill the form with:
  Name: Test Student
  Email: test@student.com
  Student ID: 12345
  Phone: 9876543210
  Password: TestPass@123"

→ Go to http://localhost:5173
→ Click Register
→ Fill form with above data
→ Click Register button
→ Screenshot: Shows "Verify your email" page
```

**Step 3:** Show OTP in console (1 min)
```
"Notice the OTP code appears here in the backend console:
→ Point to terminal showing "OTP Code: XXXXXX"
→ This is for demo mode - in production it would be emailed"

→ Enter the OTP code shown in console
→ Click Verify
→ Screenshot: Shows successful verification message
```

**Step 4:** Login with registered credentials (1 min)
```
"Now let me login with the email and password I just registered:
→ Click Login button
→ Enter: test@student.com / TestPass@123
→ Point to backend console again showing new OTP
→ Enter that OTP

This proves the registered data persisted in the database!"
→ Screenshot: Shows student dashboard
```

**Code to Show:**
```javascript
// backend/db/userDB.js - Line 87-105 (createUser function)
// This is where the user data is stored with hashed password

// backend/services/authService.js - Line 320
// const { salt, hash } = hashPasswordWithSalt(password);
// Shows password is immediately hashed before storage
```

---

### **Demo 2: Role-Based Access Control (8 minutes)**

**Step 1:** Explain RBAC (2 min)
```
"Now I'll show you Role-Based Access Control. In this system,
there are 3 roles: Admin, Recruiter, and Student.

All three use the SAME login button, but they get different views
based on their role in the database. The role is stored in the user
record and checked after every login.

Let me show the ACL (Access Control List):"
→ Open backend/utils/acl.js
→ Show permission matrix table
→ Point out: {admin: [...], recruiter: [...], student: [...]}
```

**Step 2:** Login as Student (2 min)
```
"First, let me login as a student:"
→ Go to http://localhost:5173
→ Logout if needed
→ Login with: student@student.com / Demo@123456
→ Enter OTP from console
→ Screenshot: Shows student dashboard with:
   - "Browse Jobs"
   - "Submit Applications"
   - "View My Applications"
```

**Step 3:** Logout and login as Recruiter (2 min)
```
"Now let me logout and login as recruiter:"
→ Logout
→ Login with: recruiter@company.com / Demo@123456
→ Enter OTP from console
→ Screenshot: Shows recruiter dashboard with:
   - "View Job Postings"
   - "Manage Candidates"
   - "Review Applications"

Notice it's the SAME login form but completely different dashboard!"
```

**Step 4:** Logout and login as Admin (2 min)
```
"Finally, let me login as admin:"
→ Logout
→ Login with: admin@portal.com / Demo@123456
→ Enter OTP from console
→ Screenshot: Shows admin dashboard with:
   - "System Configuration"
   - "User Management"
   - "View All Analytics"

Same login button, three completely different experiences!"
```

**Code to Show:**
```javascript
// backend/middleware/auth.js - Lines 45-80 (checkPermission)
// Shows how role and action are checked against ACL

// project/src/components/ProtectedRoute.tsx
// Shows frontend role checking:
// if (!requiredRoles.includes(user.role)) return <AccessDenied/>
```

---

### **Demo 3: Security Implementations (5 minutes)**

**Step 1:** Password Hashing (1 min)
```
"Let me show you where passwords are hashed:"
→ Open backend/utils/hashing.js Lines 1-50
→ Point to hashPasswordWithSalt function
→ Explain:
  - PBKDF2-HMAC-SHA512 algorithm
  - 100,000 iterations (makes brute force slow)
  - Random 16-byte salt (same password = different hash)
  - Constant-time comparison (prevents timing attacks)
```

**Step 2:** JWT Tokens (1 min)
```
"Here's how JWT tokens are created after MFA:"
→ Lines 55-100 in same file
→ Point to generateJWT function
→ Explain:
  - Three parts: Header.Payload.Signature
  - HMAC-SHA256 signature (can't forge)
  - 7-day expiration
  - Payload contains role and userId

Let me show you the JWT in action:"
→ Open browser DevTools (F12)
→ Go to Application → LocalStorage
→ Show 'token' value
→ Explain: "This is the JWT stored in browser"
```

**Step 3:** Data Encryption (1 min)
```
"Here's where data is encrypted at rest:"
→ Open backend/utils/encryption.js Lines 1-70
→ Point to encryptAES256 function
→ Explain:
  - AES-256-CBC algorithm
  - Random IV (initialization vector) per encryption
  - Returns: IV:CipherText (format)
  - Used for sensitive data like resumes
```

**Step 4:** Encoding (1 min)
```
"And here's where we use Base64URL encoding:"
→ Open backend/utils/encoding.js Lines 1-40
→ Point to encodeBase64URL / decodeBase64URL
→ Explain:
  - Safe for URLs and emails
  - Used for OTP codes, JWT parts
  - Not encryption (can be decoded), just encoding

Finally, here's Digital Signatures:"
→ Lines 125-160 in hashing.js
→ Show createSignature / verifySignature
→ Explain:
  - HMAC-SHA256
  - Ensures data hasn't been modified
  - Used in JWT verification
```

**Code Reference Summary:**
```
PASSWORD HASHING:          backend/utils/hashing.js        Lines 1-50
JWT TOKENS:                backend/utils/hashing.js        Lines 55-100
DIGITAL SIGNATURES:        backend/utils/hashing.js        Lines 125-160
DATA ENCRYPTION (AES):     backend/utils/encryption.js     Lines 1-70
RSA ENCRYPTION:            backend/utils/encryption.js     Lines 75-110
BASE64 ENCODING:           backend/utils/encoding.js       Lines 1-40
RBAC ENFORCEMENT:          backend/middleware/auth.js      Lines 45-80
ACL PERMISSIONS:           backend/utils/acl.js            All lines
```

### 🔗 Diagram components → where in code (and are they isolated?)
- **Registration / Credential Issuance (RA / Credential Service):**
  - Files: `backend/routes/auth.js`, `backend/services/authService.js`, `backend/db/userDB.js` (registerUser, sendMFAOTP, verifyMFAOTP)
  - Isolation: Implemented as a clear *auth* module (routes + service + DB). It is logically separated but runs inside the same backend process (not a separate microservice).

- **Subscriber / Claimant (User-facing UI):**
  - Files: `project/src/pages/Register.tsx`, `project/src/pages/Login.tsx`, `project/src/pages/VerifyOTP.tsx`, `project/src/context/AuthContext.tsx`
  - Isolation: UI and backend are decoupled via REST APIs (good separation of concerns).

- **Authenticated Session / Token Issuance:**
  - Files: `backend/services/authService.js` (generate token after MFA), `backend/utils/hashing.js` (signature helpers); frontend token handling in `AuthContext.tsx`.
  - Isolation: Issuance logic (generateJWT) is separate from verification logic (middleware), so responsibilities are separated.

- **Token/Credential Validation (Verifier):**
  - Files: `backend/middleware/auth.js` (authenticateToken, authorizeRole), `backend/utils/hashing.js` (verifySignature)
  - Isolation: Validation is implemented as reusable middleware — isolated and reusable across routes.

- **Relying Party (RP) / Protected UI:**
  - Files: `project/src/components/ProtectedRoute.tsx`, protected route definitions in `project/src/App.tsx`, backend route handlers that use `middleware/auth.js`.
  - Isolation: RP (frontend) trusts tokens and is a separate process at runtime (frontend vs backend), though in the same repo.

- **Credential Maintenance / Admin actions:**
  - Files: admin routes and user management code (various `backend/routes/*`), ACL in `backend/utils/acl.js` and enforcement in `backend/middleware/auth.js`.
  - Isolation: Admin functionality is gated by RBAC middleware and kept separate from student flows.

**Short answer:** All components are implemented as distinct modules (routes → services → utils → middleware → frontend) and are *logically decoupled* with clear boundaries, but they are not deployed as independent microservices — everything runs in the same backend process/repo. This makes the codebase modular and easy to inspect/modify while keeping runtime simplicity.

---

## ❓ Expected Questions & Answers

### Q1: "How do you know the password is really hashed and not stored plaintext?"

**Answer:**
```
"Great question! Let me show you the code:
→ Open backend/db/userDB.js Line 87-105 (createUser)
→ Point: 'See here, we store passwordHash and passwordSalt, never password'
→ Open backend/services/authService.js Line 160
→ Point: 'When verifying, we use verifyPasswordWithSalt() which compares
   hashes, it never stores or logs the actual password'
→ You can also test it:
  1. Register a user
  2. Look in the database - password is never there
  3. Only hash and salt are stored"
```

### Q2: "How are the 3 roles implemented if there's only 1 login form?"

**Answer:**
```
"Excellent observation! The 3 roles are determined by the user's record
in the database, not by the login process itself.

→ Open backend/db/userDB.js - Look at user objects
→ See: role: 'student' | 'recruiter' | 'admin'

When someone logs in:
1. System looks up their email in database
2. Retrieves their role from their user record
3. Returns that role to frontend
4. Frontend shows different UI based on that role
5. Backend enforces permissions via middleware

So even though the login form is identical for all 3,
the role is determined by what's in the database, not the form.

Want to see it in action?
→ Login as student, logout
→ Login as recruiter - completely different dashboard
→ Login as admin - completely different dashboard
Same form, different roles!"
```

### Q3: "Why use multiple encryption methods? Why not just one?"

**Answer:**
```
"Different methods serve different purposes:

1. PBKDF2 (Password Hashing):
   - Specifically for passwords
   - Includes salt to prevent rainbow tables
   - Slow (100k iterations) to make brute force hard
   
2. AES-256 (Symmetric Encryption):
   - For data at rest (like files, documents)
   - Fast and efficient for large data
   - Same key encrypts and decrypts
   
3. RSA-2048 (Asymmetric Encryption):
   - For key exchange with external systems
   - Public key for encryption, private for decryption
   - Much slower, but no need to share keys
   
4. HMAC-SHA256 (Digital Signatures):
   - For verification, not secrecy
   - Ensures data wasn't modified
   - Used in JWT tokens
   
5. Base64URL (Encoding):
   - Not encryption, just safe formatting
   - Makes data URL and email safe
   - Used for OTP codes and JWT parts

So it's like having different tools:
- Hammer for nails, screwdriver for screws, wrench for bolts
- Each tool is right for its specific job!"
```

### Q4: "How long does the OTP last? Can someone reuse it?"

**Answer:**
```
"Good security question!

OTP Details:
→ Open backend/services/authService.js Line 200
→ Validity: 10 minutes from generation
→ After 10 minutes: OTP expires automatically
→ Attempts allowed: 3 tries before lockout
→ Single-use: After verification, OTP is DELETED

So if I generate an OTP code 331060:
- It expires in 10 minutes
- After I use it once, it's gone
- Someone can't capture it and use it later
- This prevents replay attacks"
```

### Q5: "Can an attacker brute force the password?"

**Answer:**
```
"Very difficult, because of our PBKDF2 hashing:

→ Open backend/utils/hashing.js Line 10-30
→ Show: PBKDF2 with 100,000 iterations

Why this makes brute force slow:
- Each password attempt takes 100,000 crypto operations
- A modern computer might do 1 billion operations/second
- So one password attempt takes ~0.0001 seconds minimum
- To try 1 billion passwords: 100,000+ seconds (27+ hours)
- With a strong password: impossible in practical time

Additionally:
- Different salt for each password (rainbow tables don't work)
- We could add rate limiting to prevent multiple attempts
- Account lockout after N failed attempts"
```

---

## ✅ Presentation Checklist During Demo

As you demonstrate, check these off:

### Registration Demo
- [ ] Explain password hashing before demo
- [ ] Show hashing code (backend/utils/hashing.js)
- [ ] Register new user visibly
- [ ] Point to OTP in console
- [ ] Enter OTP and complete registration
- [ ] Logout
- [ ] Login with same credentials to prove persistence

### RBAC Demo
- [ ] Explain ACL matrix
- [ ] Show backend/utils/acl.js
- [ ] Login as student (show student dashboard)
- [ ] Logout
- [ ] Login as recruiter (show recruiter dashboard)
- [ ] Logout
- [ ] Login as admin (show admin dashboard)
- [ ] Point out: SAME LOGIN FORM, DIFFERENT VIEWS

### Security Demo
- [ ] Show password hashing code + explain algorithm
- [ ] Show JWT token code + explain signature
- [ ] Show JWT in browser DevTools LocalStorage
- [ ] Show encryption code + explain AES-256
- [ ] Show encoding code + explain Base64URL
- [ ] Show digital signatures code + explain purpose

### Timing Check
- [ ] Registration demo: 5 minutes
- [ ] RBAC demo: 8 minutes
- [ ] Security demo: 5 minutes
- [ ] Q&A: flexible
- [ ] **Total: 15-20 minutes** ✅

---

## 📝 Notes to Avoid Mistakes

### Do:
✅ Have all files open before evaluator joins  
✅ Practice the demo once beforehand  
✅ Keep backend console visible (shows OTP)  
✅ Explain WHY things work, not just WHAT  
✅ Go slowly - evaluator needs time to understand  
✅ Use exact code examples from files  
✅ Show working code, not just talk about it  
✅ Have demo credentials written down  

### Don't:
❌ Rush through the demo  
❌ Open files you haven't seen before  
❌ Explain from memory, use actual code  
❌ Forget to show OTP in console  
❌ Skip the "why" - only show "what"  
❌ Use different credentials than demo ones  
❌ Accidentally close important browser tabs  
❌ Use Internet Explorer (😅 use Chrome/Edge)  

---

## 🎯 Success Metrics

### Evaluator Will Be Impressed If You:
✅ Clearly explain registration persistence with live demo  
✅ Show OTP appearing in console (proves it works)  
✅ Demonstrate all 3 roles with same login button  
✅ Show code for every security feature  
✅ Know line numbers without searching  
✅ Explain WHY each algorithm is used  
✅ Stay calm and confident  
✅ Answer questions accurately  

### Evaluator Will Love If You:
⭐ Show JWT token in DevTools  
⭐ Explain timing attacks and how you prevent them  
⭐ Compare different encryption methods  
⭐ Show ACL permission matrix  
⭐ Explain salt and iterations for PBKDF2  
⭐ Demo account lockout or rate limiting (if implemented)  
⭐ Know where to find everything instantly  

---

## 🚀 Final Preparation Checklist

**1 Week Before:**
- [ ] Read all 3 evaluation guide files
- [ ] Understand all code locations
- [ ] Test all demo flows manually

**3 Days Before:**
- [ ] Practice entire demo script
- [ ] Time yourself (should be 15-20 min)
- [ ] Fix any issues that appear
- [ ] Memorize key file locations

**1 Day Before:**
- [ ] Do one full practice run
- [ ] Have all files open and ready
- [ ] Test that both servers work
- [ ] Clear VS Code workspace (no clutter)

**Day Of:**
- [ ] Start both servers
- [ ] Open all required files as tabs
- [ ] Test one registration flow
- [ ] Have demo credentials ready
- [ ] Close unnecessary applications
- [ ] Take a deep breath - you're prepared! 💪

---

## 📞 Quick Reference During Demo

If you forget something, just reference this table:

| Feature | File | Lines | What to Say |
|---------|------|-------|------------|
| Registration | authService.js | 290-350 | "User data is stored here with hashed password" |
| Password Hash | hashing.js | 1-50 | "PBKDF2 with 100k iterations and random salt" |
| JWT Token | hashing.js | 55-100 | "Signature proves token wasn't modified" |
| Encryption | encryption.js | 1-70 | "AES-256-CBC with random IV for each message" |
| RBAC Check | middleware/auth.js | 45-80 | "Verifies user has permission for this action" |
| ACL Matrix | acl.js | All | "3 roles × 6 resources = granular control" |
| Base64 | encoding.js | 1-40 | "Makes data safe for URLs and emails" |
| Demo Login | db/userDB.js | 5-50 | "Pre-initialized demo accounts with hashed passwords" |

---

## 🎊 You're Ready!

You now have:
✅ Complete understanding of all 3 features  
✅ Live demo scripts ready to run  
✅ Code locations memorized  
✅ Answers to expected questions  
✅ Professional presentation materials  

**Your evaluator will be impressed. Go show them what you've built! 🚀**

---

**Questions Before Starting?**
- Check `FEATURE_EXPLANATION_GUIDE.md` for deep dives
- Check `QUICK_DEMO_GUIDE.md` for step-by-step procedures
- Check `SECURITY_IMPLEMENTATION_MAP.md` for code locations

**Good luck! You've got this! 💯**
