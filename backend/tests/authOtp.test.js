import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import User from "../models/userModel.js";

describe("🔑 Phase 7: OTP, Password Reset, OAuth & Session Security", () => {
  const student = {
    name: "OTP Student",
    email: "otp.student@example.com",
    password: "Password123#",
    role: "student",
  };

  const createStudent = async (email = student.email) => {
    const res = await request(app).post("/api/auth/signup").send({ ...student, email });
    return res.body;
  };

  // ==========================================
  // SIGNUP ROLE INJECTION (P0 SECURITY)
  // ==========================================
  describe("POST /api/auth/signup — Role Escalation Guard", () => {
    it("should reject signup with role:'admin' injected in payload", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "Sneaky Admin",
        email: "sneaky.admin@example.com",
        password: "Password123#",
        role: "admin",
      });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Invalid registration role");

      // Verify no admin was created
      const dbUser = await User.findOne({ email: "sneaky.admin@example.com" });
      expect(dbUser).toBeNull();
    });

    it("should reject signup with any other invalid role", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "Role Probe",
        email: "role.probe@example.com",
        password: "Password123#",
        role: "superuser",
      });

      expect(res.status).toBe(400);
    });
  });

  // ==========================================
  // OTP & PASSWORD RESET FLOW
  // ==========================================
  describe("POST /api/auth/sendotp", () => {
    it("should generate and store a 6-digit OTP for existing user", async () => {
      await createStudent();

      const res = await request(app)
        .post("/api/auth/sendotp")
        .send({ email: student.email });

      expect(res.status).toBe(200);
      expect(res.body.message).toContain("OTP sent successfully");

      const dbUser = await User.findOne({ email: student.email });
      expect(dbUser.resetOtp).toMatch(/^\d{6}$/);
      expect(dbUser.otpExpires.getTime()).toBeGreaterThan(Date.now());
      expect(dbUser.isOtpVerifed).toBe(false);
    });

    it("should return 404 for non-existent email", async () => {
      const res = await request(app)
        .post("/api/auth/sendotp")
        .send({ email: "ghost@example.com" });

      expect(res.status).toBe(404);
    });
  });

  describe("POST /api/auth/verifyotp", () => {
    it("should verify correct OTP and mark isOtpVerifed", async () => {
      await createStudent();
      await request(app).post("/api/auth/sendotp").send({ email: student.email });

      const dbUser = await User.findOne({ email: student.email });
      const otp = dbUser.resetOtp;

      const res = await request(app)
        .post("/api/auth/verifyotp")
        .send({ email: student.email, otp });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      const updated = await User.findOne({ email: student.email });
      expect(updated.isOtpVerifed).toBe(true);
      expect(updated.resetOtp).toBeFalsy();
      expect(updated.otpExpires).toBeFalsy();
    });

    it("should reject wrong OTP with 400", async () => {
      await createStudent();
      await request(app).post("/api/auth/sendotp").send({ email: student.email });

      const res = await request(app)
        .post("/api/auth/verifyotp")
        .send({ email: student.email, otp: "000000" });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Invalid OTP");
    });

    it("should reject expired OTP with 400", async () => {
      await createStudent();
      await request(app).post("/api/auth/sendotp").send({ email: student.email });

      // Force expiry in DB
      await User.findOneAndUpdate(
        { email: student.email },
        { otpExpires: new Date(Date.now() - 1000) }
      );
      const dbUser = await User.findOne({ email: student.email });

      const res = await request(app)
        .post("/api/auth/verifyotp")
        .send({ email: student.email, otp: dbUser.resetOtp });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("OTP expired");
    });

    it("should not allow OTP reuse after successful verification", async () => {
      await createStudent();
      await request(app).post("/api/auth/sendotp").send({ email: student.email });
      const dbUser = await User.findOne({ email: student.email });
      const otp = dbUser.resetOtp;

      // First verify — succeeds
      await request(app)
        .post("/api/auth/verifyotp")
        .send({ email: student.email, otp });

      // Reuse same OTP — should fail (OTP cleared from DB)
      const res = await request(app)
        .post("/api/auth/verifyotp")
        .send({ email: student.email, otp });

      expect(res.status).toBe(400);
    });
  });

  describe("POST /api/auth/resetpassword", () => {
    it("should reject reset without OTP verification", async () => {
      await createStudent();

      const res = await request(app)
        .post("/api/auth/resetpassword")
        .send({ email: student.email, password: "NewPassword123#" });

      expect(res.status).toBe(404);
      expect(res.body.message).toContain("OTP verification is required");
    });

    it("should complete full OTP → reset → login-with-new-password flow", async () => {
      await createStudent();
      await request(app).post("/api/auth/sendotp").send({ email: student.email });
      const dbUser = await User.findOne({ email: student.email });

      await request(app)
        .post("/api/auth/verifyotp")
        .send({ email: student.email, otp: dbUser.resetOtp });

      const resetRes = await request(app)
        .post("/api/auth/resetpassword")
        .send({ email: student.email, password: "BrandNewPass123#" });

      expect(resetRes.status).toBe(200);

      // Old password must fail
      const oldLogin = await request(app).post("/api/auth/login").send({
        email: student.email,
        password: student.password,
      });
      expect(oldLogin.status).toBe(400);

      // New password must work
      const newLogin = await request(app).post("/api/auth/login").send({
        email: student.email,
        password: "BrandNewPass123#",
      });
      expect(newLogin.status).toBe(200);
    });
  });

  // ==========================================
  // GOOGLE OAUTH
  // ==========================================
  describe("POST /api/auth/googleauth", () => {
    it("should create a new verified student account for new Google email", async () => {
      const res = await request(app).post("/api/auth/googleauth").send({
        name: "Google User",
        email: "google.new@example.com",
        photoUrl: "https://example.com/photo.jpg",
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.user.role).toBe("student");
      expect(res.body.user.isVerified).toBe(true);

      const dbUser = await User.findOne({ email: "google.new@example.com" });
      expect(dbUser.password).toBeNull(); // Google users have no password
    });

    it("should reject googleauth with role:'admin' for new user", async () => {
      const res = await request(app).post("/api/auth/googleauth").send({
        name: "Google Admin",
        email: "google.admin@example.com",
        role: "admin",
      });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Invalid registration role");
    });

    it("should NOT overwrite existing user role on google login", async () => {
      // Create student via signup
      await createStudent();

      // Google login same email with role:"educator" attempt — must keep student
      const res = await request(app).post("/api/auth/googleauth").send({
        name: "OTP Student",
        email: student.email,
        role: "educator",
      });

      expect(res.status).toBe(200);
      const dbUser = await User.findOne({ email: student.email });
      expect(dbUser.role).toBe("student"); // unchanged
    });

    it("should block banned user from google login", async () => {
      await createStudent();
      await User.findOneAndUpdate({ email: student.email }, { isBanned: true });

      const res = await request(app).post("/api/auth/googleauth").send({
        name: "OTP Student",
        email: student.email,
      });

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("banned");
    });
  });

  // ==========================================
  // SESSION GUARD
  // ==========================================
  describe("Session Expiry & Clear Session", () => {
    it("should return 401 with sessionExpired when sessionExpiresAt is past", async () => {
      const signup = await createStudent();
      const token = signup.token;

      // Force session expiry
      await User.findOneAndUpdate(
        { email: student.email },
        { sessionExpiresAt: new Date(Date.now() - 1000) }
      );

      const res = await request(app)
        .get("/api/user/getcurrentuser")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(401);
      expect(res.body.sessionExpired).toBe(true);
      expect(res.body.message).toContain("Session expired");

      // Session fields should be auto-cleared
      const dbUser = await User.findOne({ email: student.email });
      expect(dbUser.currentSessionId).toBeNull();
    });

    it("should invalidate old token when user logs in from a new session (single-device guard)", async () => {
      await createStudent();

      // Session 1: signup token
      const session1 = await request(app).post("/api/auth/login").send({
        email: student.email,
        password: student.password,
      });
      const token1 = session1.body.token;

      // Token1 works
      const ok = await request(app)
        .get("/api/user/getcurrentuser")
        .set("Authorization", `Bearer ${token1}`);
      expect(ok.status).toBe(200);

      // Session 2: login again → new sessionId
      const session2 = await request(app).post("/api/auth/login").send({
        email: student.email,
        password: student.password,
      });
      const token2 = session2.body.token;
      expect(session2.body.sessionId).not.toBe(session1.body.sessionId);

      // Old token must now be rejected
      const stale = await request(app)
        .get("/api/user/getcurrentuser")
        .set("Authorization", `Bearer ${token1}`);
      expect(stale.status).toBe(401);
      expect(stale.body.sessionExpired).toBe(true);

      // New token still works
      const fresh = await request(app)
        .get("/api/user/getcurrentuser")
        .set("Authorization", `Bearer ${token2}`);
      expect(fresh.status).toBe(200);
    });

    it("POST /api/auth/clearsession should clear stuck session for a user", async () => {
      await createStudent();

      const res = await request(app)
        .post("/api/auth/clearsession")
        .send({ email: student.email });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);

      const dbUser = await User.findOne({ email: student.email });
      expect(dbUser.currentSessionId).toBeNull();
      expect(dbUser.sessionExpiresAt).toBeNull();
    });
  });
});
