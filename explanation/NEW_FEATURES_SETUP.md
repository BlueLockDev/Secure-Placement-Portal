# New Features Setup Guide

## Overview
Three major features have been added to the Placement Portal:

1. **Real-time OTP for Email Authentication**
2. **Fixed Registration Flow with Email Verification**
3. **Resume/Document Upload & Storage**

---

## 1. Real-Time OTP Email Configuration

### Gmail Setup (Recommended)

1. **Enable 2-Step Verification on your Google Account:**
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password:**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated 16-character password

3. **Update Backend `.env` file:**
   ```bash
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=xxxxxxxx xxxxxxxx
   ```

### Alternative Email Providers

**SendGrid:**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=SG.xxxxxxxx...
```

**AWS SES:**
```env
SMTP_HOST=email-smtp.us-east-1.amazonaws.com
SMTP_PORT=587
SMTP_USER=your-aws-user
SMTP_PASSWORD=your-aws-password
```

---

## 2. Registration Flow Changes

### Old Flow:
```
Register → Auto-login → Verify OTP → Dashboard
```

### New Flow:
```
Register → Send OTP to Email → Verify OTP → Redirect to Login → Login with Credentials → Verify MFA OTP → Dashboard
```

### What Changed:

**Backend (`authService.js`):**
- `registerUser()` now:
  - Validates user doesn't already exist
  - Hashes password with PBKDF2
  - Creates user with `emailVerified: false`
  - Sends OTP to user's email
  
- New `verifyRegistrationOTP()` method:
  - Verifies OTP
  - Marks email as verified
  - User can now login

**Frontend (`AuthContext.tsx`):**
- New `verifyRegistrationOTP()` method for registration OTP verification
- Updated `register()` to call backend API instead of mock
- Login now verifies email is confirmed before allowing access

**Routes (auth.js):**
- New endpoint: `POST /api/auth/verify-registration-otp`
- Login now checks `emailVerified` status

### User Journey:

1. **User Registers:**
   ```
   Name: John Doe
   Email: john@example.com
   Password: SecurePass123
   Student ID: STU001
   Phone: +1234567890
   ```

2. **Backend sends OTP via email** (checks .env configuration)

3. **User receives email with OTP** and enters it on Verify OTP page

4. **After verification**, user is redirected to Login page with success message

5. **User logs in** with email and password

6. **MFA OTP is sent** for additional security

7. **User enters MFA OTP** and accesses dashboard

---

## 3. Resume/Document Upload & Storage

### Backend Setup

**New Files Created:**
- `services/resumeService.js` - Resume upload/download logic
- `routes/resumes.js` - Resume API endpoints
- `uploads/` directory - Stores uploaded files

**New Dependencies:**
- `multer` - File upload handling
- `cookie-parser` - Already in dependencies

### API Endpoints

```
POST   /api/resumes/upload              - Upload resume
GET    /api/resumes/my-resume          - Get own resume metadata
GET    /api/resumes/download/:filename  - Download resume file
DELETE /api/resumes/delete              - Delete own resume
GET    /api/resumes/all                 - List all resumes (Admin only)
```

### Frontend Changes

**New Component: `components/ResumeUpload.tsx`**
- Drag-and-drop file upload
- File type validation (PDF, DOC, DOCX)
- File size validation (max 5MB)
- Download and delete functionality
- Visual feedback during upload

**Updated Pages:**
- `pages/student/ApplicationForm.tsx` - Integrated ResumeUpload component
- Students can upload resume directly in application form

### File Security

**Upload Validation:**
- Only PDF, DOC, DOCX files allowed
- Maximum 5MB file size
- Files stored with user ID in filename: `userId_timestamp_originalName`

**Download Security:**
- File owner or admin can download
- Ownership verified through user ID in filename
- Authorization header required

**Storage:**
- Files stored in `backend/uploads/` directory
- Not directly web-accessible
- Served through authenticated API endpoint

### User Resume Upload Flow:

1. **Navigate to Application Form** → Student Dashboard

2. **Drag-and-drop or click to upload resume**

3. **System validates:**
   - File type (PDF/DOC/DOCX)
   - File size (< 5MB)

4. **Backend:**
   - Saves file with secure naming
   - Stores metadata in user database
   - Returns file information

5. **Frontend shows:**
   - File name
   - File size
   - Upload date
   - Download/Delete buttons

6. **Can replace file:**
   - Old file automatically deleted
   - New file uploaded

---

## Installation & Setup

### 1. Install Dependencies:

```bash
cd backend
npm install

cd ../project
npm install
```

### 2. Configure Environment:

```bash
cd backend
cp .env.example .env
# Edit .env with Gmail credentials
```

### 3. Run Application:

```bash
# From project-bolt root
npm run dev

# Or individually:
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd project && npm run dev
```

### 4. Test New Features:

**Test Registration Flow:**
1. Go to `/register`
2. Fill in details
3. Check terminal/console for OTP
4. Enter OTP on Verify page
5. Redirected to Login
6. Login with credentials
7. Enter MFA OTP

**Test Resume Upload:**
1. Login as student
2. Go to `/student/apply`
3. Upload resume (try drag-drop)
4. Submit application

---

## Environment Variables Guide

### `backend/.env`

```env
# Server
PORT=5000                                    # Server port
NODE_ENV=development                         # Environment mode
CORS_ORIGIN=http://localhost:5173           # Frontend URL

# Authentication
JWT_SECRET=min-32-chars-long-random-string  # JWT signing key
REFRESH_TOKEN_SECRET=min-32-chars-long      # Refresh token key
ENCRYPTION_KEY=min-32-chars-long            # Data encryption key

# Email (Gmail)
GMAIL_USER=your-email@gmail.com             # Gmail address
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx      # 16-char app password

# Logging
LOG_LEVEL=info                              # Log level
```

---

## Security Considerations

### 1. Password Hashing
- PBKDF2-HMAC-SHA512
- 100,000 iterations
- 16-byte random salt
- Prevents rainbow table attacks

### 2. OTP Security
- 6-digit OTP
- 10-minute expiration
- 3-attempt limit
- Single-use (deleted after verification)

### 3. File Upload Security
- MIME type validation
- File size limits
- Ownership verification
- Secure file naming with user ID

### 4. Token Security
- JWT with 7-day expiration
- Separate refresh token (30 days)
- HttpOnly cookies (production)
- CSRF protection (can be added)

---

## Troubleshooting

### OTP Not Being Sent

1. **Check .env configuration:**
   ```bash
   # Gmail setup
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
   ```

2. **Check Gmail settings:**
   - Enable 2-Step Verification
   - Generate App Password (not regular password)

3. **Check backend logs:**
   - Look for email error messages
   - Verify SMTP connection

### Resume Upload Fails

1. **Check file type:**
   - Only PDF, DOC, DOCX allowed
   - Check MIME type

2. **Check file size:**
   - Maximum 5MB
   - Reduce file size if too large

3. **Check uploads directory:**
   ```bash
   # Should exist and be writable
   backend/uploads/
   ```

4. **Check authentication:**
   - JWT token must be valid
   - User must be authenticated

### Registration OTP Not Received

1. Check spam/promotions folder in email
2. Verify GMAIL_USER and GMAIL_APP_PASSWORD in .env
3. Check backend console for error messages
4. Ensure 2-Step Verification is enabled on Gmail account

---

## Next Steps

### Recommended Future Enhancements:

1. **Persistent Database**
   - Replace in-memory UserDB with MongoDB/PostgreSQL
   - Add data persistence across server restarts

2. **Email Templates**
   - Use HTML templates for professional emails
   - Branding and customization

3. **Resend OTP**
   - Add endpoint to resend OTP
   - Rate limiting to prevent abuse

4. **Resume Versioning**
   - Keep version history of uploaded resumes
   - Allow switching between versions

5. **Advanced File Storage**
   - Move to cloud (S3, Azure Blob)
   - File encryption at rest
   - Virus scanning

6. **Email Verification Link**
   - Instead of OTP, send verification link
   - Click link to auto-verify

7. **Two-Factor Authentication Backup Codes**
   - Generate backup codes for account recovery
   - Reduce OTP dependency

---

For questions or issues, check the console logs and error messages for more details!
