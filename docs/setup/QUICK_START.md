# 🚀 Quick Start - Run the Project

## 5-Second Command

```bash
npm run dev
```

Then open:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

---

## Step-by-Step (2 minutes)

### 1. Navigate to Project Root
```bash
cd project-bolt
```

### 2. Install Dependencies (first time only)
```bash
npm install
cd backend && npm install && cd ..
```

### 3. Start Development Servers
```bash
npm run dev
```

Both servers start automatically:
- ✅ Frontend: React Vite dev server
- ✅ Backend: Express + nodemon (auto-restart)

---

## Demo Credentials (All Working ✅)

Use any of these to login:

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@portal.com` | `Demo@123456` |
| Recruiter | `recruiter@company.com` | `Demo@123456` |
| Student | `student@student.com` | `Demo@123456` |

---

## What Happens After Login

1. ✅ **Enter Email & Password** → Authenticates with backend
2. ✅ **MFA Verification Page** → Shows OTP input form
3. ✅ **Check Backend Console** → OTP code appears in terminal
4. ✅ **Enter OTP** → Completes MFA, redirects to dashboard
5. ✅ **Role-Based Dashboard** → See different content by role

---

## URLs to Visit

| Page | URL |
|------|-----|
| Login | http://localhost:5173/login |
| Register | http://localhost:5173/register |
| Health Check | http://localhost:5000/api/health |
| Security Info | http://localhost:5000/api/security |

---

## Troubleshooting

### Port Already in Use
```bash
# Kill existing node processes
Get-Process node | Stop-Process -Force

# Or use different ports
PORT=5001 npm run dev  # Backend
```

### Dependencies Not Installed
```bash
# Clear and reinstall
rm -r node_modules package-lock.json
npm install
```

### Backend Not Starting
```bash
# Check for errors
cd backend
npm run dev
# Look for [INIT] messages - should show demo accounts initialized
```

---

## Next Steps

- 📖 **Read:** [EVALUATION_GUIDE.md](../evaluation/EVALUATION_GUIDE.md)
- 🧪 **Test:** Follow [DEMO_TEST_CASES.md](../evaluation/DEMO_TEST_CASES.md)
- 📚 **Learn:** See [SECURITY_DOCUMENTATION.md](../security/SECURITY_DOCUMENTATION.md)

---

**You're all set! 🎉**
