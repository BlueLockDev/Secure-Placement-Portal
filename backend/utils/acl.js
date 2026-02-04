/**
 * ACCESS CONTROL MATRIX (ACM) & ACL IMPLEMENTATION
 * 
 * SUBJECTS (Users/Roles):
 * 1. Student - Can view own applications, submit applications, view own profile
 * 2. Recruiter - Can view assigned applications, view candidate profiles, provide feedback (read-only)
 * 3. Admin - Can manage users, approve/reject applications, view all data, system configuration
 * 
 * OBJECTS (Resources):
 * 1. ApplicationForm - Job application submissions
 * 2. StudentProfile - Student information and profile
 * 3. ApplicationReview - Admin review and approval
 * 4. SystemConfig - System configuration and settings
 * 5. UserManagement - User accounts and roles
 * 6. RecruitmentDashboard - Recruitment analytics
 * 
 * ACCESS RIGHTS:
 * R = Read, W = Write, D = Delete, X = Execute
 */

const ACL = {
  // STUDENT PERMISSIONS
  student: {
    ApplicationForm: ['READ', 'WRITE', 'SUBMIT'],
    StudentProfile: ['READ', 'WRITE'],
    ApplicationReview: ['READ'], // Can view own reviews
    SystemConfig: [],
    UserManagement: [],
    RecruitmentDashboard: [],
  },

  // RECRUITER PERMISSIONS
  recruiter: {
    ApplicationForm: ['READ'], // Read-only access to assigned applications
    StudentProfile: ['READ'], // View candidate profiles
    ApplicationReview: ['READ', 'PROVIDE_FEEDBACK'], // Can review and give feedback but not approve
    SystemConfig: [],
    UserManagement: [],
    RecruitmentDashboard: ['READ'], // View recruitment analytics
  },

  // ADMIN PERMISSIONS
  admin: {
    ApplicationForm: ['READ', 'WRITE', 'DELETE', 'APPROVE', 'REJECT'],
    StudentProfile: ['READ', 'WRITE', 'DELETE'],
    ApplicationReview: ['READ', 'WRITE', 'APPROVE', 'REJECT'],
    SystemConfig: ['READ', 'WRITE', 'EXECUTE'],
    UserManagement: ['READ', 'WRITE', 'DELETE', 'CREATE'],
    RecruitmentDashboard: ['READ', 'WRITE'],
  },
};

/**
 * Checks if a user has permission to perform an action on a resource
 * @param {string} userRole - User's role (student, recruiter, admin)
 * @param {string} resource - Resource name (ApplicationForm, StudentProfile, etc.)
 * @param {string} action - Action to perform (READ, WRITE, DELETE, etc.)
 * @returns {boolean} - True if permission is granted
 */
export const hasPermission = (userRole, resource, action) => {
  if (!ACL[userRole]) {
    return false;
  }

  const permissions = ACL[userRole][resource];
  if (!permissions) {
    return false;
  }

  return permissions.includes(action.toUpperCase());
};

/**
 * Checks if user can access a specific resource (generic check)
 * @param {string} userRole - User's role
 * @param {string} resource - Resource name
 * @returns {boolean} - True if user has any access to resource
 */
export const canAccessResource = (userRole, resource) => {
  if (!ACL[userRole]) {
    return false;
  }

  const permissions = ACL[userRole][resource];
  return permissions && permissions.length > 0;
};

/**
 * Gets all permissions for a user on a specific resource
 * @param {string} userRole - User's role
 * @param {string} resource - Resource name
 * @returns {array} - Array of permissions
 */
export const getPermissions = (userRole, resource) => {
  if (!ACL[userRole]) {
    return [];
  }

  return ACL[userRole][resource] || [];
};

/**
 * Gets all resources a user has access to
 * @param {string} userRole - User's role
 * @returns {object} - Object with resources as keys and permissions as values
 */
export const getUserResources = (userRole) => {
  return ACL[userRole] || {};
};

/**
 * ACCESS CONTROL MATRIX VIEW
 * Shows which roles can perform which actions on which resources
 */
export const getAccessControlMatrix = () => {
  const resources = Object.keys(ACL.student);
  const roles = Object.keys(ACL);

  const matrix = {};

  resources.forEach((resource) => {
    matrix[resource] = {};
    roles.forEach((role) => {
      matrix[resource][role] = ACL[role][resource] || [];
    });
  });

  return matrix;
};

/**
 * RESOURCE-SPECIFIC POLICIES
 */

// ApplicationForm Access Policy
export const ApplicationFormPolicy = {
  POLICY: 'Students can submit applications. Recruiters view assigned applications. Admins manage all.',
  JUSTIFY: 'Students need to apply for positions. Recruiters review assigned applications. Admins oversee the process.',
};

// StudentProfile Access Policy
export const StudentProfilePolicy = {
  POLICY: 'Students can manage own profile. Recruiters view assigned student profiles. Admins view/edit all.',
  JUSTIFY: 'Students should control their own information. Recruiters need profile access for hiring decisions. Admins ensure data integrity.',
};

// ApplicationReview Access Policy
export const ApplicationReviewPolicy = {
  POLICY: 'Students see own reviews. Recruiters provide feedback (non-binding). Admins make final decisions.',
  JUSTIFY: 'Students receive feedback. Recruiters contribute to evaluation. Admins maintain hiring standards.',
};

// SystemConfig Access Policy
export const SystemConfigPolicy = {
  POLICY: 'Only admins can configure system settings.',
  JUSTIFY: 'System stability and security require admin-only configuration access.',
};

// UserManagement Access Policy
export const UserManagementPolicy = {
  POLICY: 'Only admins can create, modify, or delete user accounts.',
  JUSTIFY: 'Prevents unauthorized user creation and ensures proper identity management.',
};

// RecruitmentDashboard Access Policy
export const RecruitmentDashboardPolicy = {
  POLICY: 'Recruiters and admins can view analytics. Admins can modify reports.',
  JUSTIFY: 'Recruiters need visibility into hiring metrics. Admins control analytics configuration.',
};

/**
 * Middleware-ready permission checker
 * Used in Express routes
 * @param {string} resource - Resource being accessed
 * @param {string} action - Action being performed
 * @returns {function} - Middleware function
 */
export const checkPermission = (resource, action) => {
  return (req, res, next) => {
    const userRole = req.user?.role;

    if (!hasPermission(userRole, resource, action)) {
      return res.status(403).json({
        error: 'Access Denied',
        message: `User role '${userRole}' does not have '${action}' permission on '${resource}'`,
      });
    }

    next();
  };
};

export default {
  ACL,
  hasPermission,
  canAccessResource,
  getPermissions,
  getUserResources,
  getAccessControlMatrix,
  ApplicationFormPolicy,
  StudentProfilePolicy,
  ApplicationReviewPolicy,
  SystemConfigPolicy,
  UserManagementPolicy,
  RecruitmentDashboardPolicy,
  checkPermission,
};
