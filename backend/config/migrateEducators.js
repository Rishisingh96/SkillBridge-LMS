import User from "../models/userModel.js";

/**
 * Ensures backward-compatibility for existing educators created before
 * the Educator Approval feature. Any existing educator without an approval
 * status or set to 'not_applicable' is promoted to 'approved'.
 */
export const migrateExistingEducators = async () => {
  try {
    const result = await User.updateMany(
      {
        role: "educator",
        $or: [
          { educatorApprovalStatus: { $exists: false } },
          { educatorApprovalStatus: null },
          { educatorApprovalStatus: "not_applicable" },
        ],
      },
      {
        $set: { educatorApprovalStatus: "approved" },
      }
    );

    if (result.modifiedCount > 0) {
      console.log(`✅ Migrated ${result.modifiedCount} existing educators to approved status.`);
    }
  } catch (error) {
    console.error("Migration error for existing educators:", error);
  }
};

export default migrateExistingEducators;
