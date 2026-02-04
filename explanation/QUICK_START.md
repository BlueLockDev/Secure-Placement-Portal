# Quick Start Guide - New Features

## 🚀 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Email (Optional but Recommended)
Create/update `backend/.env`:
```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

To get Gmail App Password:
1. Go to https://myaccount.google.com/apppasswords
2. Select Mail and Windows Computer
3. Copy the 16-character password

### Step 3: Run Application
```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 5173).

---

## 🧪 Testing New Features

### Feature 1: Registration with Email OTP

1. Go to `http://localhost:5173/register`
2. Fill in all fields:
   ```
   Name: Test Student
   Email: test@example.com
   Student ID: STU123
   Phone: +1234567890
   Password: TestPass123
   ```
3. Click "Create Account"
4. You'll see: "Registration successful! Check your email for the OTP"
5. Check browser console for OTP code (if Gmail not configured)
6. Enter OTP on `/verify-otp` page
7. Success! Redirected to `/login`
8. Now login with your email and password

### Feature 2: Resume Upload

1. Login as student
2. Go to `/student/apply`
3. Scroll to "Resume Upload" section
4. Either drag-drop or click to select PDF/DOC/DOCX file (max 5MB)
5. File uploads and shows with metadata
6. Click download or delete as needed
7. Submit application

---

## 📊 What Each File Does

### Backend Changes:

**New Files:**
- `services/resumeService.js` - Handles file uploads and downloads
- `routes/resumes.js` - Resume API endpoints
- `uploads/` - Directory where files are stored

**Modified Files:**
- `services/authService.js` - Now sends real emails via Gmail SMTP
- `routes/auth.js` - New endpoint for registration OTP verification
- `server.js` - Added resume routes
- `package.json` - Added multer for file handling

### Frontend Changes:

**New Files:**
- `components/ResumeUpload.tsx` - Beautiful upload component

**Modified Files:**
- `context/AuthContext.tsx` - Now uses real backend API
- `pages/Register.tsx` - Better error handling and success messages
- `pages/VerifyOTP.tsx` - Handles both registration and login OTP
- `pages/student/ApplicationForm.tsx` - Integrated resume upload

---

## 🔑 Key API Endpoints

### Auth Endpoints:
```
POST /api/auth/register                    - Create new user
POST /api/auth/verify-registration-otp    - Verify email after registration
POST /api/auth/login                       - Login with email/password
POST /api/auth/mfa/verify-otp             - Verify MFA OTP
```

### Resume Endpoints:
```
POST   /api/resumes/upload        - Upload file
GET    /api/resumes/my-resume     - Get own resume info
GET    /api/resumes/download/:id  - Download file
DELETE /api/resumes/delete        - Delete resume
GET    /api/resumes/all           - View all (admin only)
```

---

## 🎯 User Flows

### Registration Flow:
```
User Registration
        ↓
Backend stores user (email not verified yet)
        ↓
OTP sent to email
        ↓
User verifies OTP
        ↓
Email marked as verified
        ↓
Redirect to Login page
        ↓
User logs in with credentials
        ↓
MFA OTP sent
        ↓
Dashboard access
```

### Resume Upload Flow:
```
User on Application Form
        ↓
Select or drag-drop file
        ↓
System validates (type & size)
        ↓
File uploaded to server
        ↓
Metadata stored in database
        ↓
Can download or delete
```

---

## 🐛 Troubleshooting

### OTP Not Sent via Email?
- Gmail not configured in `.env`? Check console for OTP instead
- Using Gmail? Verify app password is correct
- Check `backend/server.js` console logs for errors

### Resume Upload Fails?
- Only PDF, DOC, DOCX files allowed
- File must be less than 5MB
- Check that `backend/uploads/` directory exists

### Can't Login After Registration?
- Make sure you verified the OTP
- Check email field matches registration email
- Password must match exactly (case-sensitive)

### Backend Not Starting?
- Run `npm install` in backend directory
- Check that port 5000 is not in use
- Verify Node.js is installed (v14+)

---

## 📝 Environment Variables

### Required:
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Optional (for email):
```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

If not configured, OTP will print to console instead.

---

## 💡 Tips

1. **During development:** OTP codes print to browser console
2. **Gmail setup:** App passwords are different from account password
3. **File storage:** Files saved with user ID in filename for security
4. **Only PNG/JPG?** Make sure you're uploading PDF/DOC/DOCX
5. **Large files?** Compress PDF or convert DOC to smaller format

---

## 🎓 What You Can Customize

### Email Template:
Edit in `backend/services/authService.js` around line 35-50

### File Upload Limits:
Edit in `backend/routes/resumes.js` or `backend/services/resumeService.js`

### UI Styling:
Edit components in `project/src/components/ResumeUpload.tsx`

### OTP Expiration:
Edit in `backend/db/userDB.js` in `storeOTP()` method

---

## 🔒 Security Notes

✅ Passwords hashed with PBKDF2 (100,000 iterations)
✅ OTP single-use and time-limited (10 min)
✅ Files validated before upload
✅ User ownership verified for downloads
✅ All API endpoints require authentication

---

## 📞 Next Features to Add

1. **Password Reset** - Forgot password functionality
2. **Profile Picture** - User avatar uploads
3. **Document Encryption** - Encrypt sensitive files at rest
4. **Notifications** - In-app and email alerts
5. **Application History** - View past applications
6. **Recruiter Dashboard** - View applications by role
7. **Interview Scheduling** - Calendar integration

---

## ✅ Verification Checklist

- [ ] `npm install` completed
- [ ] Backend `.env` file exists
- [ ] `backend/uploads/` directory exists
- [ ] `npm run dev` starts both servers
- [ ] Can access http://localhost:5173
- [ ] Can access http://localhost:5000/api/health
- [ ] Can register new user
- [ ] Can verify OTP
- [ ] Can login with credentials
- [ ] Can upload resume

---

**Everything is set up! Start developing with `npm run dev` 🚀**
