const isRole = (...roles) => {
  return (req, res, next) => {

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    // If role includes educator and user is educator, verify approval
    if (req.user.role === "educator" && req.user.educatorApprovalStatus !== "approved") {
      return res.status(403).json({
        success: false,
        message: req.user.educatorApprovalStatus === "pending"
          ? "Your educator account is pending admin approval."
          : "Your educator application was rejected.",
        approvalStatus: req.user.educatorApprovalStatus,
      });
    }

    next();
  };
};

export default isRole;