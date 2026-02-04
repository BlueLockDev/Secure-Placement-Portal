# 📊 ACCESS CONTROL MATRIX (ACM) - DETAILED VISUALIZATION

## Overview
This document provides a complete Access Control Matrix for the Placement Portal system, showing exactly what each role can do with each resource.

---

## ACM Table Format

| **Resource** | **Action** | **Student** | **Recruiter** | **Admin** | **Justification** |
|---|---|---|---|---|---|
| **ApplicationForm** | READ | ✅ Own | ✅ Assigned | ✅ All | Student: See own apps. Recruiter: Assigned applications. Admin: All |
| | WRITE | ✅ Own | ❌ | ✅ All | Student: Edit own draft. Admin: Edit any. Recruiter: Cannot modify |
| | SUBMIT | ✅ | ❌ | ❌ | Only students can submit applications |
| | DELETE | ❌ | ❌ | ✅ All | Only admin can delete records |
| | APPROVE | ❌ | ❌ | ✅ | Only admin makes final approval decisions |
| | REJECT | ❌ | ❌ | ✅ | Only admin makes final rejection decisions |
| **StudentProfile** | READ | ✅ Own | ✅ Assigned | ✅ All | Student: Own profile. Recruiter: Candidates. Admin: All |
| | WRITE | ✅ Own | ❌ | ✅ All | Student: Update own profile. Admin: Update any |
| | DELETE | ❌ | ❌ | ✅ All | Only admin can delete user accounts |
| **ApplicationReview** | READ | ✅ Own | ✅ Assigned | ✅ All | Student: Own reviews. Recruiter/Admin: Assigned/all |
| | WRITE | ❌ | ✅ Feedback | ✅ | Recruiter: Add feedback. Admin: Full write |
| | APPROVE | ❌ | ❌ | ✅ | Admin makes binding approval decision |
| | REJECT | ❌ | ❌ | ✅ | Admin makes binding rejection decision |
| | PROVIDE_FEEDBACK | ❌ | ✅ | ✅ | Recruiter can give feedback (non-binding) |
| **SystemConfig** | READ | ❌ | ❌ | ✅ | Admin only |
| | WRITE | ❌ | ❌ | ✅ | Admin only |
| | EXECUTE | ❌ | ❌ | ✅ | Admin only - system maintenance |
| **UserManagement** | READ | ❌ | ❌ | ✅ All | Admin views user list |
| | CREATE | ❌ | ❌ | ✅ | Admin creates new users |
| | WRITE | ❌ | ❌ | ✅ | Admin modifies user data |
| | DELETE | ❌ | ❌ | ✅ | Admin removes users |
| **RecruitmentDashboard** | READ | ❌ | ✅ | ✅ | Recruiter: Own assigned positions. Admin: All |
| | WRITE | ❌ | ❌ | ✅ | Only admin modifies reports |
| | CREATE | ❌ | ❌ | ✅ | Only admin creates new dashboard items |

---

## Detailed Resource Policies

### 1. ApplicationForm Resource

**Subjects with Access:** Student, Recruiter, Admin

**Detailed Actions:**

| Action | Student | Recruiter | Admin | Notes |
|--------|---------|-----------|-------|-------|
| **READ** | ✅ Own only | ✅ Assigned | ✅ All | `GET /api/applications` filters by role |
| **WRITE** | ✅ Draft status | ❌ | ✅ All | Student can edit unsent applications |
| **SUBMIT** | ✅ | ❌ | ❌ | `POST /api/applications/submit` student-only |
| **DELETE** | ❌ | ❌ | ✅ | Admins can remove applications from system |
| **APPROVE** | ❌ | ❌ | ✅ | `PUT /api/applications/:id/approve` admin-only |
| **REJECT** | ❌ | ❌ | ✅ | `PUT /api/applications/:id/reject` admin-only |

**Access Control Implementation:**
```javascript
// READ - Student sees own
if (role === 'student') {
  applications = applications.filter(app => app.studentId === userId)
}

// SUBMIT - Student only
app.post('/submit',
  authenticateToken,
  authorizeRole(['student']),
  authorizePermission('ApplicationForm', 'SUBMIT')
)
```

---

### 2. StudentProfile Resource

**Subjects with Access:** Student, Recruiter, Admin

**Detailed Actions:**

| Action | Student | Recruiter | Admin | Notes |
|--------|---------|-----------|-------|-------|
| **READ** | ✅ Own | ✅ Assigned candidates | ✅ All | Different endpoints return filtered data |
| **WRITE** | ✅ Own | ❌ | ✅ Any | Students update own. Admins update any |
| **DELETE** | ❌ | ❌ | ✅ | Removes student from system |

**Policy Justification:**
- **Student READ/WRITE Own:** Students control their personal information
- **Recruiter READ:** Recruiters need access to candidate profiles for hiring decisions
- **Admin READ/WRITE All:** Admins ensure data accuracy and system integrity

---

### 3. ApplicationReview Resource

**Subjects with Access:** Student, Recruiter, Admin

**Detailed Actions:**

| Action | Student | Recruiter | Admin | Notes |
|--------|---------|-----------|-------|-------|
| **READ** | ✅ Own reviews | ✅ Assigned reviews | ✅ All reviews | Students see feedback on their applications |
| **WRITE** | ❌ | ✅ Feedback | ✅ Full review | Recruiter: comments/feedback. Admin: decisions |
| **APPROVE** | ❌ | ❌ | ✅ | Final approval by admin |
| **REJECT** | ❌ | ❌ | ✅ | Final rejection by admin |
| **PROVIDE_FEEDBACK** | ❌ | ✅ | ✅ | Recruiter gives non-binding feedback |

**Decision-Making Flow:**
```
1. Student submits application
2. Recruiter reviews → provides feedback
3. Recruiter feedback visible to student (informational)
4. Admin reviews feedback + application
5. Admin makes FINAL decision (APPROVE/REJECT)
```

---

### 4. SystemConfig Resource

**Subjects with Access:** Admin only

**Admin-Only Resource for System Management**

| Action | Admin | Notes |
|--------|-------|-------|
| **READ** | ✅ | View system settings, configurations |
| **WRITE** | ✅ | Modify settings, feature flags |
| **EXECUTE** | ✅ | Run maintenance tasks, system operations |

**Examples:**
- OTP timeout settings
- Password policy configuration
- Email service settings
- Role definitions
- Feature toggles

---

### 5. UserManagement Resource

**Subjects with Access:** Admin only

**Admin-Only Resource for User Lifecycle Management**

| Action | Admin | Notes |
|--------|-------|-------|
| **READ** | ✅ | View all users, roles, permissions |
| **CREATE** | ✅ | Create new student/recruiter/admin accounts |
| **WRITE** | ✅ | Modify user details, roles, status |
| **DELETE** | ✅ | Deactivate or remove user accounts |

**Policy Justification:**
- **Admin-Only Access:** Prevents unauthorized user creation, role escalation, or account tampering
- **Audit Trail:** All admin user management actions logged with signatures

---

### 6. RecruitmentDashboard Resource

**Subjects with Access:** Recruiter, Admin

**Analytics and Reporting Resource**

| Action | Recruiter | Admin | Notes |
|--------|-----------|-------|-------|
| **READ** | ✅ Own positions | ✅ All | Recruiters see assigned position analytics |
| **WRITE** | ❌ | ✅ | Admins create/modify reports |
| **CREATE** | ❌ | ✅ | Admins add new dashboard items |

**Dashboard Contents:**
- Total applications received
- Application status breakdown
- Recruiter performance metrics
- Candidate pipeline status
- Hiring timeline tracking

---

## Role Capability Summary

### Student Role Capabilities
```
✅ View own profile
✅ Edit own profile  
✅ Submit applications
✅ View own applications
✅ View feedback on own applications
✅ Change own password

❌ Approve/reject applications
❌ View other students' data
❌ Access system settings
❌ Create users
❌ Access analytics dashboard
```

### Recruiter Role Capabilities
```
✅ View assigned student profiles
✅ View assigned applications
✅ Provide feedback on applications (non-binding)
✅ View recruitment analytics for own positions
✅ Change own password

❌ Approve/reject applications (binding)
❌ Delete applications
❌ Modify system settings
❌ Create users
❌ View all students (only assigned)
```

### Admin Role Capabilities
```
✅ Full access to all resources
✅ Create/modify/delete users
✅ Approve/reject applications
✅ View all student profiles
✅ View all applications
✅ Modify system settings
✅ Create system reports
✅ Manage user roles
✅ Audit all actions
```

---

## Data Flow with ACL Enforcement

### Example 1: Student Submitting Application

```
1. Student clicks "Submit Application"
2. Frontend: POST /api/applications/submit with data
3. Backend Middleware Chain:
   ├─ authenticateToken → Verify JWT valid
   ├─ authorizeRole(['student']) → Check role is student
   ├─ authorizePermission('ApplicationForm', 'SUBMIT') → Check ACL
   ├─ validateBody(['position', 'company']) → Validate input
   └─ Handler: Process and store application
4. Response: Application created, encrypted and signed
```

### Example 2: Admin Approving Application

```
1. Admin clicks "Approve" on application
2. Frontend: PUT /api/applications/APP001/approve
3. Backend Middleware Chain:
   ├─ authenticateToken → Verify JWT valid
   ├─ authorizeRole(['admin']) → Check role is admin
   ├─ authorizePermission('ApplicationReview', 'APPROVE') → Check ACL
   └─ Handler: Update application status
4. Action logged with digital signature for audit trail
5. Response: Application approved, audit logged
```

### Example 3: Recruiter Trying to Delete Application

```
1. Recruiter tries: DELETE /api/applications/APP001
2. Backend Middleware Chain:
   ├─ authenticateToken → ✅ Valid
   ├─ authorizeRole(['admin']) → ❌ FAIL - Recruiter role
   └─ Response: 403 Forbidden
   "User role 'recruiter' does not have DELETE permission on ApplicationForm"
```

---

## Security Implications

### Why These Controls Exist

**1. StudentProfile Visibility Rules**
- **Issue:** Students should not see each other's information (privacy)
- **Control:** `READ` filtered to own profile only for students
- **Admin Override:** Admins can see all for moderation/audits

**2. Approval Authority**
- **Issue:** Only admins should make binding hiring decisions
- **Control:** `APPROVE` and `REJECT` admin-only
- **Recruiter Role:** Limited to feedback (non-binding)

**3. System Configuration Access**
- **Issue:** System settings affect all users (security/stability)
- **Control:** `SystemConfig` restricted to admin
- **Why:** Prevents unauthorized changes to OTP timeout, password policy, etc.

**4. User Management Restriction**
- **Issue:** Creating fake accounts, privilege escalation
- **Control:** User creation/deletion admin-only
- **Why:** Prevents unauthorized account creation and role tampering

**5. Delete Permission Restriction**
- **Issue:** Data destruction without audit trail
- **Control:** `DELETE` limited to admins
- **Why:** Maintains data integrity and enables audit trail

---

## Testing the ACL

### Test Case 1: Role-Based Access

```bash
# Login as student
POST /api/auth/login
{ "email": "student@student.com", "password": "..." }

# Try to access admin dashboard
GET /api/system/config
# Expected: 403 Forbidden
# Error: "User role 'student' does not have READ permission on SystemConfig"
```

### Test Case 2: Resource-Specific Permissions

```bash
# Login as recruiter
POST /api/auth/login
{ "email": "recruiter@company.com", "password": "..." }

# Try to approve application
PUT /api/applications/APP001/approve
# Expected: 403 Forbidden
# Error: "User role 'recruiter' does not have APPROVE permission on ApplicationReview"
```

### Test Case 3: Owner-Only Access

```bash
# Login as student #1
POST /api/auth/login
{ "email": "student1@student.com", "password": "..." }

# Try to view student #2's application
GET /api/applications/APP_FROM_STUDENT_2
# Expected: 403 Forbidden or empty list
# Reason: Students can only view own applications
```

---

## Audit Trail Integration

All resource accesses are logged with:
- **Who:** User ID and role
- **What:** Resource and action
- **When:** Timestamp
- **Signature:** Digital signature of action (proves integrity)

```javascript
// Example: Admin approval logged with signature
{
  action: "ApplicationReview.APPROVE",
  adminId: "admin_001",
  applicationId: "APP001",
  timestamp: "2024-01-27T10:00:00Z",
  signature: "abc123def456..." // HMAC-SHA256
}
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2024-01-27 | Initial ACM with 6 resources, 3 roles |

---

**This Access Control Matrix ensures granular, role-based security while maintaining usability for all user types.**
