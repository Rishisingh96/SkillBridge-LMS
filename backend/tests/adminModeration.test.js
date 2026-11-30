import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../app.js";
import User from "../models/userModel.js";

describe("🛡️ Phase 7: Admin User Moderation Suite", () => {
  let adminToken;
  let adminId;
  let studentToken;
  let studentId;

  beforeEach(async () => {
    // Admin cannot be created via public signup — insert directly
    const hashedPassword = await bcrypt.hash("AdminPass123#", 10);
    const admin = await User.create({
      name: "Platform Admin",
      email: `admin_${Date.now()}@example.com`,
      password: hashedPassword,
      role: "admin",
    });
    adminId = admin._id;
    const tokenRes = await request(app).post("/api/auth/login").send({
      email: admin.email,
      password: "AdminPass123#",
    });
    adminToken = tokenRes.body.token;

    // Regular student via public signup
    const studentRes = await request(app).post("/api/auth/signup").send({
      name: "Mod Student",
      email: `mod_student_${Date.now()}@example.com`,
      password: "Password123#",
      role: "student",
    });
    studentToken = studentRes.body.token;
    studentId = studentRes.body.user._id;
  });

  // ==========================================
  // USER LISTING
  // ==========================================
  describe("GET /api/admin/users & /students & /educators", () => {
    it("should return all non-admin users without password field", async () => {
      const res = await request(app)
        .get("/api/admin/users")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.users)).toBe(true);
      expect(res.body.users.length).toBeGreaterThanOrEqual(1);

      // Admin must be excluded from listing
      expect(res.body.users.find((u) => u._id === adminId.toString())).toBeUndefined();
      // Password must never leak
      res.body.users.forEach((u) => expect(u.password).toBeUndefined());
    });

    it("should return only students from /api/admin/students", async () => {
      const res = await request(app)
        .get("/api/admin/students")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      res.body.students.forEach((s) => expect(s.role).toBe("student"));
    });
  });

  // ==========================================
  // BAN / UNBAN
  // ==========================================
  describe("PUT /api/admin/ban/:userId & unban", () => {
    it("should ban a student and immediately block their existing token", async () => {
      // Student token works before ban
      const before = await request(app)
        .get("/api/user/getcurrentuser")
        .set("Authorization", `Bearer ${studentToken}`);
      expect(before.status).toBe(200);

      const banRes = await request(app)
        .put(`/api/admin/ban/${studentId}`)
        .set("Authorization", `Bearer ${adminToken}`);
      expect(banRes.status).toBe(200);
      expect(banRes.body.message).toContain("banned");

      // Same token must now be rejected by isAuth
      const after = await request(app)
        .get("/api/user/getcurrentuser")
        .set("Authorization", `Bearer ${studentToken}`);
      expect(after.status).toBe(403);
      expect(after.body.message).toContain("banned");
    });

    it("should unban a previously banned user", async () => {
      await request(app)
        .put(`/api/admin/ban/${studentId}`)
        .set("Authorization", `Bearer ${adminToken}`);

      const unbanRes = await request(app)
        .put(`/api/admin/unban/${studentId}`)
        .set("Authorization", `Bearer ${adminToken}`);
      expect(unbanRes.status).toBe(200);

      const dbUser = await User.findById(studentId);
      expect(dbUser.isBanned).toBe(false);
    });

    it("should refuse to ban an admin account (403)", async () => {
      const res = await request(app)
        .put(`/api/admin/ban/${adminId}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("Cannot ban admin");
    });
  });

  // ==========================================
  // ROLE MANAGEMENT
  // ==========================================
  describe("PUT /api/admin/role/:userId", () => {
    it("should change student role to educator with pending approval status", async () => {
      const res = await request(app)
        .put(`/api/admin/role/${studentId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ role: "educator" });

      expect(res.status).toBe(200);
      expect(res.body.user.role).toBe("educator");
      expect(res.body.user.educatorApprovalStatus).toBe("pending");
    });

    it("should reject invalid role values with 400", async () => {
      const res = await request(app)
        .put(`/api/admin/role/${studentId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ role: "superadmin" });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Invalid role");
    });

    it("should refuse to change an admin's role (403)", async () => {
      const res = await request(app)
        .put(`/api/admin/role/${adminId}`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ role: "student" });

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("Cannot change admin role");
    });

    it("should reject role change attempt by a non-admin student (403)", async () => {
      const res = await request(app)
        .put(`/api/admin/role/${adminId}`)
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ role: "educator" });

      expect(res.status).toBe(403);
    });
  });

  // ==========================================
  // USER DELETION
  // ==========================================
  describe("DELETE /api/admin/user/:userId", () => {
    it("should delete a regular user", async () => {
      const res = await request(app)
        .delete(`/api/admin/user/${studentId}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      const dbUser = await User.findById(studentId);
      expect(dbUser).toBeNull();
    });

    it("should refuse to delete an admin account (403)", async () => {
      const res = await request(app)
        .delete(`/api/admin/user/${adminId}`)
        .set("Authorization", `Bearer ${adminToken}`);

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("Cannot delete admin");
    });
  });
});
