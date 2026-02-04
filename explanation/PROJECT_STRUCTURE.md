# 📂 PROJECT STRUCTURE - VISUAL GUIDE

## Complete Project Tree

```
project-bolt/
│
├── 📄 README.md                          ⭐ START HERE - Project overview
├── 📄 START_HERE_EVALUATION.md           ⭐ 30-min master evaluation guide  
├── 📄 SECURITY_DOCUMENTATION_INDEX.md    📍 Navigation guide
├── 📄 REORGANIZATION_SUMMARY.md          📍 New structure explained
│
├── 📂 docs/                              ← ORGANIZED DOCUMENTATION HUB
│   │
│   ├── 📄 README.md                      🗺️  DOCUMENTATION INDEX (START HERE!)
│   │                                        └─ Time estimates
│   │                                        └─ Recommended paths
│   │                                        └─ Quick facts
│   │
│   ├── 🔐 security/                      (HOW IT WORKS - Deep technical)
│   │   ├── 📄 SECURITY_OVERVIEW.md       📊 High-level summary (15 min)
│   │   ├── 📄 SECURITY_DOCUMENTATION.md  🔬 Complete technical deep-dive (45 min)
│   │   ├── 📄 SECURITY_QUICK_VISUAL.md   🎨 ASCII diagrams & flowcharts (20 min)
│   │   └── 📄 IMPLEMENTATION_SUMMARY.md   📝 What was built & why (20 min)
│   │
│   ├── 📋 evaluation/                    (HOW TO DEMONSTRATE - Evaluation ready)
│   │   ├── 📄 EVALUATION_GUIDE.md        🎯 Demo procedures & instructions (30 min)
│   │   └── 📄 DEMO_TEST_CASES.md         ✅ 12 step-by-step test procedures (60 min)
│   │
│   ├── 🛠️  setup/                        (HOW TO RUN - Quick start)
│   │   ├── 📄 SETUP_GUIDE.md             📖 Complete installation guide (15 min)
│   │   └── 📄 QUICK_START.md             ⚡ Quick 2-minute startup (NEW!)
│   │
│   └── 📚 reference/                     (QUICK LOOKUPS - Cheat sheets)
│       ├── 📄 QUICK_REFERENCE.md         📌 Cheat sheet & quick facts
│       ├── 📄 ACL_MATRIX.md              🔐 Permission matrix (3 roles × 6 resources)
│       └── 📄 FILES_MANIFEST.md          📋 File descriptions & purposes
│
├── 📂 backend/                           ← SOURCE CODE (Backend)
│   ├── 📄 server.js                      Express app & initialization
│   ├── 📄 package.json                   Dependencies
│   │
│   ├── 📂 utils/                         Core cryptographic functions
│   │   ├── 📄 hashing.js                 ← PBKDF2, JWT, signatures
│   │   ├── 📄 encryption.js              ← AES-256-CBC, RSA-2048
│   │   ├── 📄 encoding.js                ← Base64, Base64URL encoding
│   │   └── 📄 acl.js                     ← Access Control List matrix
│   │
│   ├── 📂 middleware/
│   │   └── 📄 auth.js                    ← Auth & authorization checks
│   │
│   ├── 📂 services/
│   │   └── 📄 authService.js             ← Authentication business logic
│   │
│   ├── 📂 routes/
│   │   ├── 📄 auth.js                    ← Auth endpoints
│   │   ├── 📄 applications.js            ← Application endpoints
│   │   └── 📄 resumes.js                 ← Resume handling
│   │
│   └── 📂 db/
│       └── 📄 userDB.js                  ← User database (in-memory)
│
└── 📂 project/                           ← SOURCE CODE (Frontend)
    ├── 📄 package.json                   Dependencies
    ├── 📄 vite.config.ts                 Vite configuration
    │
    └── 📂 src/
        ├── 📄 main.tsx                   Entry point
        ├── 📄 App.tsx                    Main app component
        ├── 📄 index.css                  Global styles
        │
        ├── 📂 context/
        │   └── 📄 AuthContext.tsx        ← Authentication state management
        │
        ├── 📂 pages/
        │   ├── 📄 Login.tsx              ← Login page
        │   ├── 📄 Register.tsx           ← Registration page
        │   ├── 📄 VerifyOTP.tsx          ← OTP verification
        │   ├── 📄 ForgotPassword.tsx     ← Password recovery
        │   ├── 📄 Landing.tsx            ← Landing page
        │   ├── 📄 AccessDenied.tsx       ← 403 error page
        │   ├── 📄 NotFound.tsx           ← 404 error page
        │   │
        │   ├── 📂 student/               ← Student dashboard pages
        │   │   ├── 📄 Dashboard.tsx      ← Student dashboard
        │   │   ├── 📄 Profile.tsx        ← Student profile
        │   │   └── 📄 ApplicationForm.tsx ← Apply to jobs
        │   │
        │   ├── 📂 recruiter/             ← Recruiter dashboard pages
        │   │   ├── 📄 Dashboard.tsx      ← Recruiter dashboard
        │   │   └── 📄 Profile.tsx        ← Recruiter profile
        │   │
        │   └── 📂 admin/                 ← Admin dashboard pages
        │       ├── 📄 Dashboard.tsx      ← Admin dashboard
        │       └── 📄 Profile.tsx        ← Admin profile
        │
        ├── 📂 components/                ← Reusable UI components
        │   ├── 📄 Button.tsx             ← Button component
        │   ├── 📄 Input.tsx              ← Input component
        │   ├── 📄 Card.tsx               ← Card component
        │   ├── 📄 Layout.tsx             ← Layout component
        │   └── 📄 ProtectedRoute.tsx     ← Route protection
        │
        └── 📂 utils/                     ← Utility functions
            └── (Shared utilities)
```

---

## 🎯 QUICK NAVIGATION MAP

### **Reading Paths by Time**

```
⚡ 5-MINUTE PATH
├── README.md (root)
└── Done! Know what it is

🚀 15-MINUTE PATH  
├── README.md
├── docs/setup/QUICK_START.md
└── npm run dev ← Try it!

⏰ 30-MINUTE EVALUATION PATH
├── START_HERE_EVALUATION.md
├── docs/setup/QUICK_START.md
├── docs/evaluation/EVALUATION_GUIDE.md
└── Live demo

📚 90-MINUTE THOROUGH EVALUATION PATH
├── docs/README.md (understand structure)
├── docs/security/SECURITY_OVERVIEW.md
├── docs/evaluation/EVALUATION_GUIDE.md
├── docs/security/SECURITY_QUICK_VISUAL.md
└── Follow tests 1-6 from docs/evaluation/DEMO_TEST_CASES.md

🔬 3+ HOUR COMPLETE AUDIT PATH
├── All security documentation
├── All test cases (12 total)
├── Complete code review
└── Q&A session
```

---

## 📍 WHERE TO FIND THINGS

| Need | File | Time |
|------|------|------|
| **How to run** | `docs/setup/QUICK_START.md` | 2 min |
| **Project overview** | `README.md` | 5 min |
| **Start evaluation** | `START_HERE_EVALUATION.md` | 30 min |
| **Security overview** | `docs/security/SECURITY_OVERVIEW.md` | 15 min |
| **Detailed security** | `docs/security/SECURITY_DOCUMENTATION.md` | 45 min |
| **Visual diagrams** | `docs/security/SECURITY_QUICK_VISUAL.md` | 20 min |
| **How to demo** | `docs/evaluation/EVALUATION_GUIDE.md` | 30 min |
| **Test procedures** | `docs/evaluation/DEMO_TEST_CASES.md` | 60 min |
| **Quick facts** | `docs/reference/QUICK_REFERENCE.md` | 5 min |
| **Permission matrix** | `docs/reference/ACL_MATRIX.md` | 10 min |
| **File descriptions** | `docs/reference/FILES_MANIFEST.md` | 10 min |
| **Structure explained** | `REORGANIZATION_SUMMARY.md` | 10 min |

---

## 🎓 RECOMMENDED FIRST STEPS

### **Option A: I just want to run it**
```
1. cd project-bolt
2. npm run dev
3. Open http://localhost:5173
4. Login with admin@portal.com / Demo@123456
```

### **Option B: I need to understand it first**
```
1. Read: README.md
2. Read: docs/setup/QUICK_START.md
3. Read: docs/security/SECURITY_OVERVIEW.md
4. Then: npm run dev
```

### **Option C: I'm evaluating it**
```
1. Read: START_HERE_EVALUATION.md
2. Read: docs/evaluation/EVALUATION_GUIDE.md
3. Run: npm run dev
4. Follow: docs/evaluation/DEMO_TEST_CASES.md
```

### **Option D: I need deep technical details**
```
1. Read: docs/security/SECURITY_DOCUMENTATION.md
2. Read: docs/security/SECURITY_QUICK_VISUAL.md
3. Review: Code in backend/utils/
4. Reference: docs/reference/ACL_MATRIX.md
```

---

## 📊 DOCUMENTATION STATS

| Metric | Value |
|--------|-------|
| **Total Files** | 14 (organized in docs/) |
| **Total Lines** | 4000+ |
| **Security Principles** | 12 documented |
| **Attack Vectors** | 10+ mitigated |
| **Test Cases** | 12 step-by-step |
| **Demo Accounts** | 3 (all working) |
| **Folders Organized** | 4 (security, eval, setup, ref) |
| **Code Files** | Source code separate |
| **Navigation Time** | < 5 seconds to find anything |

---

## ✨ KEY FEATURES

### **Organized Documentation**
- ✅ 4 logical categories
- ✅ Clear purpose for each folder
- ✅ Self-explanatory names

### **Easy Navigation**
- ✅ `docs/README.md` is your hub
- ✅ Time estimates for each doc
- ✅ Recommended reading paths

### **Evaluator-Ready**
- ✅ Everything organized professionally
- ✅ Quick-start guides
- ✅ Demo procedures
- ✅ Test cases included

### **Developer-Friendly**
- ✅ Source code separate
- ✅ Clear folder structure
- ✅ Reference materials available
- ✅ Architecture documented

---

## 🚀 GET STARTED NOW

### Step 1: Open Root README
```bash
# See overview of entire project
cat README.md
```

### Step 2: Navigate Documentation
```bash
# See documentation hub with index
open docs/README.md
```

### Step 3: Quick Start
```bash
# Get running in 2 minutes
cat docs/setup/QUICK_START.md
npm run dev
```

### Step 4: Learn & Evaluate
```bash
# Pick your path:
# Fast:     START_HERE_EVALUATION.md
# Security: docs/security/SECURITY_OVERVIEW.md
# Demo:     docs/evaluation/EVALUATION_GUIDE.md
# Deep:     docs/security/SECURITY_DOCUMENTATION.md
```

---

## 💡 Pro Tips

1. **Start with docs/README.md** - It's your navigation hub with all links
2. **Use time estimates** - Know how long each doc takes
3. **Follow recommended paths** - They're optimized for your use case
4. **Reference folder is handy** - Quick lookups without reading full docs
5. **Source code is separate** - Don't mix docs with code

---

**Status:** ✅ Fully Organized & Ready!  
**Navigation:** 🗺️ Intuitive & Fast  
**Evaluation:** 🎯 Professional Presentation  

**Happy Exploring! 🚀**
