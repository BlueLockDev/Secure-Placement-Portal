/**
 * IN-MEMORY APPROVALS STORE
 * Stores application approval records including digital signatures
 * For demo purposes only. In production, this should be a proper DB table.
 */

let approvals = [];

export const ApprovalsDB = {
  /**
   * Insert a new approval record
   * approval: {
   *   applicationId,
   *   studentId,
   *   internshipId,
   *   adminId,
   *   approvalTimestamp,
   *   approvalStatus,
   *   signature,
   *   signatureHash,
   *   publicKeyPem,
   *   createdAt
   * }
   */
  addApproval: (approval) => {
    const newRecord = {
      id: `approval_${Date.now()}`,
      ...approval,
      createdAt: new Date(),
    };
    approvals.push(newRecord);
    return newRecord;
  },

  getApprovalByApplicationId: (applicationId) => {
    return approvals.find((a) => a.applicationId === applicationId);
  },

  getAllApprovals: () => approvals.slice(),
};

export default ApprovalsDB;