import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../app.js";
import User from "../models/userModel.js";

describe("🛡️ Educator Registration & Admin Approval Security Suite", () => {
  let adminToken;
  let adminId;
  let studentToken;
  let studentId;

  beforeEach(async () => {
    // 1. Create Admin
    const adminRes = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Super Admin",
        email: `admin_${Date.now()}@example.com`,
        password: "AdminPassword123#",
        role: "student",
      });
    adminId = adminRes.body.user._id;
    // Elevate to admin directly in DB for testing
    await User.findByIdAndUpdate(adminId, { role: "admin" });

    // Login as admin to get valid session
    const adminLoginRes = await request(app)
      .post("/api/auth/login")
      .send({
        email: adminRes.body.user.email,
        password: "AdminPassword123#",
      });
    adminToken = adminLoginRes.body.token;

    // 2. Create Student
    const studentRes = await request(app)
      .post("/api/auth/signup")
      .send({
        name: "Normal Student",
        email: `student_${Date.now()}@example.com`,
        password: "StudentPassword123#",
        role: "student",
      });
    studentToken = studentRes.body.token;
    studentId = studentRes.body.user._id;
  });

  // ========================================================
  // SCENARIO 1: NEW EDUCATOR SIGNUP & ROUTE BLOCKING
  // ========================================================
  describe("Scenario 1: Educator Registration & Route Blocking", () => {
    it("should register educator with role 'educator' and approval status 'pending'", async () => {
      const res = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Pending Educator",
          email: `pending_${Date.now()}@example.com`,
          password: "EducatorPassword123#",
          role: "educator",
        });

      expect(res.status).toBe(201);
      expect(res.body.user.role).toBe("educator");
      expect(res.body.user.educatorApprovalStatus).toBe("pending");

      const dbUser = await User.findById(res.body.user._id);
      expect(dbUser.educatorApprovalStatus).toBe("pending");
    });

    it("should prevent privilege escalation by rejecting role: 'admin' during signup", async () => {
      const res = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Hacker Admin",
          email: `hacker_${Date.now()}@example.com`,
          password: "HackerPassword123#",
          role: "admin",
        });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Invalid registration role");
    });

    it("should strictly block pending educator from creating courses with 403 Forbidden", async () => {
      const signupRes = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Blocked Educator",
          email: `blocked_${Date.now()}@example.com`,
          password: "EducatorPassword123#",
          role: "educator",
        });

      const pendingToken = signupRes.body.token;

      const courseRes = await request(app)
        .post("/api/course/create")
        .set("Authorization", `Bearer ${pendingToken}`)
        .send({
          title: "Unauthorized Course",
          category: "Security",
        });

      expect(courseRes.status).toBe(403);
      expect(courseRes.body.message).toContain("pending admin approval");
    });

    it("should block pending educator from accessing educator dashboard stats with 403", async () => {
      const signupRes = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Blocked Stats Educator",
          email: `stats_${Date.now()}@example.com`,
          password: "EducatorPassword123#",
          role: "educator",
        });

      const pendingToken = signupRes.body.token;

      const statsRes = await request(app)
        .get("/api/course/dashboard-stats")
        .set("Authorization", `Bearer ${pendingToken}`);

      expect(statsRes.status).toBe(403);
      expect(statsRes.body.message).toContain("pending admin approval");
    });
  });

  // ========================================================
  // SCENARIO 2: ADMIN APPROVAL WORKFLOW
  // ========================================================
  describe("Scenario 2: Admin Review & Approval Workflow", () => {
    it("should list pending educators in GET /api/admin/educator-requests", async () => {
      const email = `review_edu_${Date.now()}@example.com`;
      await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Review Candidate",
          email,
          password: "Password123#",
          role: "educator",
        });

      const res = await request(app)
        .get("/api/admin/educator-requests")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      const found = res.body.requests.find((u) => u.email === email);
      expect(found).toBeDefined();
      expect(found.educatorApprovalStatus).toBe("pending");
    });

    it("should allow admin to approve educator, and approved educator can now create course", async () => {
      const signupRes = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Approve Me",
          email: `approve_${Date.now()}@example.com`,
          password: "Password123#",
          role: "educator",
        });

      const candidateId = signupRes.body.user._id;
      const candidateToken = signupRes.body.token;

      // 1. Admin Approves
      const approveRes = await request(app)
        .put(`/api/admin/educator-requests/${candidateId}/approve`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(approveRes.status).toBe(200);
      expect(approveRes.body.success).toBe(true);
      expect(approveRes.body.user.educatorApprovalStatus).toBe("approved");

      // Verify DB status
      const updatedDbUser = await User.findById(candidateId);
      expect(updatedDbUser.educatorApprovalStatus).toBe("approved");
      expect(updatedDbUser.role).toBe("educator");

      // 2. Approved Educator can now create a course
      const courseRes = await request(app)
        .post("/api/course/create")
        .set("Authorization", `Bearer ${candidateToken}`)
        .send({
          title: "Approved Course",
          category: "Web Development",
        });

      expect(courseRes.status).toBe(201);
      expect(courseRes.body.success).toBe(true);
    });

    it("should reject non-admin users from accessing educator approval APIs", async () => {
      const res = await request(app)
        .get("/api/admin/educator-requests")
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(403);
    });
  });

  // ========================================================
  // SCENARIO 3: ADMIN REJECTION WORKFLOW
  // ========================================================
  describe("Scenario 3: Admin Rejection Workflow", () => {
    it("should change user role to 'student' and approval status to 'rejected'", async () => {
      const signupRes = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Reject Candidate",
          email: `reject_${Date.now()}@example.com`,
          password: "Password123#",
          role: "educator",
        });

      const candidateId = signupRes.body.user._id;
      const candidateToken = signupRes.body.token;

      // 1. Admin Rejects
      const rejectRes = await request(app)
        .put(`/api/admin/educator-requests/${candidateId}/reject`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(rejectRes.status).toBe(200);
      expect(rejectRes.body.success).toBe(true);
      expect(rejectRes.body.user.role).toBe("student");
      expect(rejectRes.body.user.educatorApprovalStatus).toBe("rejected");

      // Verify in DB
      const dbUser = await User.findById(candidateId);
      expect(dbUser.role).toBe("student");
      expect(dbUser.educatorApprovalStatus).toBe("rejected");

      // 2. Attempting educator route with old token must fail with 403
      const courseRes = await request(app)
        .post("/api/course/create")
        .set("Authorization", `Bearer ${candidateToken}`)
        .send({
          title: "Should Fail Course",
          category: "Design",
        });

      expect(courseRes.status).toBe(403);
    });

    it("should prevent duplicate approval/rejection on already processed request", async () => {
      const signupRes = await request(app)
        .post("/api/auth/signup")
        .send({
          name: "Duplicate Action Test",
          email: `dup_${Date.now()}@example.com`,
          password: "Password123#",
          role: "educator",
        });

      const candidateId = signupRes.body.user._id;

      // First approve
      await request(app)
        .put(`/api/admin/educator-requests/${candidateId}/approve`)
        .set("Authorization", `Bearer ${adminToken}`);

      // Second approve attempt must be rejected
      const secondApprove = await request(app)
        .put(`/api/admin/educator-requests/${candidateId}/approve`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(secondApprove.status).toBe(400);
      expect(secondApprove.body.message).toContain("not pending approval");
    });
  });

  // ========================================================
  // SCENARIO 4: GOOGLE AUTH SECURITY
  // ========================================================
  describe("Scenario 4: Google Auth Role Protection", () => {
    it("should set educatorApprovalStatus to 'pending' on new Google Educator signup", async () => {
      const res = await request(app)
        .post("/api/auth/googleauth")
        .send({
          name: "Google Educator",
          email: `google_edu_${Date.now()}@gmail.com`,
          role: "educator",
          photoUrl: "https://example.com/photo.jpg",
        });

      expect(res.status).toBe(200);
      expect(res.body.user.role).toBe("educator");
      expect(res.body.user.educatorApprovalStatus).toBe("pending");
    });

    it("should never silently promote an existing student when logging in with Google", async () => {
      const email = `google_student_${Date.now()}@gmail.com`;

      // 1. Initial Student registration
      await request(app)
        .post("/api/auth/googleauth")
        .send({
          name: "Google Student",
          email,
          role: "student",
        });

      // 2. Later login attempt passing role: "educator"
      const loginRes = await request(app)
        .post("/api/auth/googleauth")
        .send({
          name: "Google Student",
          email,
          role: "educator", // Attacker attempts to promote
        });

      expect(loginRes.status).toBe(200);
      // Role MUST remain student!
      expect(loginRes.body.user.role).toBe("student");
      expect(loginRes.body.user.educatorApprovalStatus).toBe("not_applicable");
    });
  });
});
