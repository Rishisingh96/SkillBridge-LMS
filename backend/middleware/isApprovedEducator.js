/**
 * Middleware to ensure the authenticated user is an approved Educator (or Admin).
 * Blocks users with pending or rejected educator applications or non-educator roles.
 */
const isApprovedEducator = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  // Allow admin superuser access
  if (req.user.role === "admin") {
    return next();
  }

  // Verify educator role
  if (req.user.role !== "educator") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Educator role required.",
    });
  }

  // Check approval status
  if (req.user.educatorApprovalStatus === "pending") {
    return res.status(403).json({
      success: false,
      message: "Your educator account is pending admin approval.",
      approvalStatus: "pending",
    });
  }

  if (req.user.educatorApprovalStatus === "rejected") {
    return res.status(403).json({
      success: false,
      message: "Your educator application was rejected.",
      approvalStatus: "rejected",
    });
  }

  if (req.user.educatorApprovalStatus !== "approved") {
    return res.status(403).json({
      success: false,
      message: "Educator account not approved.",
      approvalStatus: req.user.educatorApprovalStatus,
    });
  }

  next();
};

export default isApprovedEducator;
