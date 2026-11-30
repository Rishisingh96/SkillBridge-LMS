import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../app.js";
import User from "../models/userModel.js";

// Mock Cloudinary so file uploads don't hit real API
vi.mock("../config/cloudinary.js", () => ({
  default: vi.fn().mockResolvedValue({
    fileUrl: "https://res.cloudinary.com/test/photo.jpg",
    publicId: "test_public_id",
    resourceType: "image",
  }),
}));

describe("👤 Phase 7: User Profile & Password Management", () => {
  let token;
  let userId;
  const creds = {
    name: "Profile User",
    email: `profile_${Date.now()}@example.com`,
    password: "Password123#",
  };

  beforeEach(async () => {
    const res = await request(app).post("/api/auth/signup").send(creds);
    token = res.body.token;
    userId = res.body.user._id;
  });

  const auth = (r) => r.set("Authorization", `Bearer ${token}`);

  // ==========================================
  // GET CURRENT USER
  // ==========================================
  describe("GET /api/user/getcurrentuser", () => {
    it("should return profile WITHOUT password or OTP fields", async () => {
      const res = await auth(request(app).get("/api/user/getcurrentuser"));

      expect(res.status).toBe(200);
      expect(res.body.email).toBe(creds.email);
      expect(res.body.password).toBeUndefined();
      expect(res.body.resetOtp).toBeUndefined();
      expect(res.body.otpExpires).toBeUndefined();
      expect(res.body.isOtpVerifed).toBeUndefined();
    });

    it("should return 401 without token", async () => {
      const res = await request(app).get("/api/user/getcurrentuser");
      expect(res.status).toBe(401);
    });
  });

  // ==========================================
  // UPDATE PROFILE
  // ==========================================
  describe("PUT /api/user/updateprofile", () => {
    it("should update name, bio and phone fields", async () => {
      const res = await auth(
        request(app)
          .put("/api/user/updateprofile")
          .send({ name: "Updated Name", bio: "Learning MERN", phone: "9999999999" })
      );

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.user.name).toBe("Updated Name");
      expect(res.body.user.bio).toBe("Learning MERN");
      expect(res.body.user.password).toBeUndefined();
    });

    it("should accept a profile photo upload (mocked Cloudinary)", async () => {
      // Create a tiny fake PNG buffer
      const pngBuffer = Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
        "base64"
      );

      const res = await auth(
        request(app)
          .put("/api/user/updateprofile")
          .attach("photo", pngBuffer, { filename: "avatar.png", contentType: "image/png" })
          .field("name", "Photo User")
      );

      expect(res.status).toBe(200);
      expect(res.body.user.photoUrl).toBe("https://res.cloudinary.com/test/photo.jpg");
    });

    it("should reject unsupported file type (.exe)", async () => {
      const exeBuffer = Buffer.from("MZ fake executable");

      const res = await auth(
        request(app)
          .put("/api/user/updateprofile")
          .attach("photo", exeBuffer, {
            filename: "malware.exe",
            contentType: "application/x-msdownload",
          })
      );

      // Multer fileFilter rejects → errorHandler → non-2xx
      expect(res.status).toBeGreaterThanOrEqual(400);
    });
  });

  // ==========================================
  // CHANGE PASSWORD
  // ==========================================
  describe("PUT /api/user/changepassword", () => {
    it("should reject missing fields", async () => {
      const res = await auth(
        request(app).put("/api/user/changepassword").send({ oldPassword: creds.password })
      );
      expect(res.status).toBe(400);
    });

    it("should reject new password shorter than 8 chars", async () => {
      const res = await auth(
        request(app).put("/api/user/changepassword").send({
          oldPassword: creds.password,
          newPassword: "short",
        })
      );
      expect(res.status).toBe(400);
      expect(res.body.message).toContain("at least 8 characters");
    });

    it("should reject incorrect old password", async () => {
      const res = await auth(
        request(app).put("/api/user/changepassword").send({
          oldPassword: "WrongOldPass123#",
          newPassword: "NewSecurePass123#",
        })
      );
      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Old password incorrect");
    });

    it("should change password and allow login with new password", async () => {
      const res = await auth(
        request(app).put("/api/user/changepassword").send({
          oldPassword: creds.password,
          newPassword: "ChangedPass456#",
        })
      );
      expect(res.status).toBe(200);

      // Verify hash actually changed in DB
      const dbUser = await User.findById(userId);
      const isOld = await bcrypt.compare(creds.password, dbUser.password);
      const isNew = await bcrypt.compare("ChangedPass456#", dbUser.password);
      expect(isOld).toBe(false);
      expect(isNew).toBe(true);

      // New password login works
      const login = await request(app).post("/api/auth/login").send({
        email: creds.email,
        password: "ChangedPass456#",
      });
      expect(login.status).toBe(200);
    });
  });
});
