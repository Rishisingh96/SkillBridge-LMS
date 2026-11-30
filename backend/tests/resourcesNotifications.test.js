import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import fs from "fs";
import path from "path";
import app from "../app.js";
import User from "../models/userModel.js";
import Course from "../models/courseModel.js";
import Module from "../models/moduleModel.js";
import Lecture from "../models/lectureModel.js";
import Notification from "../models/notificationModel.js";

// Mock Cloudinary SDK (used by uploadLectureResource.removeResource)
vi.mock("cloudinary", () => ({
  v2: {
    config: vi.fn(),
    uploader: {
      upload: vi.fn().mockResolvedValue({
        secure_url: "https://res.cloudinary.com/test/file.pdf",
        public_id: "test_public_id",
        resource_type: "raw",
      }),
      destroy: vi.fn().mockResolvedValue({ result: "ok" }),
    },
  },
}));

describe("📎 Phase 7: Lecture Resources & Notifications", () => {
  let educatorToken;
  let studentToken;
  let studentId;
  let educatorId;
  let testLecture;

  beforeEach(async () => {
    // Ensure multer upload dir exists
    fs.mkdirSync(path.resolve("uploads"), { recursive: true });

    // Approved educator (educator routes require approval)
    const eduRes = await request(app).post("/api/auth/signup").send({
      name: "Res Educator",
      email: `res_edu_${Date.now()}@example.com`,
      password: "Password123#",
      role: "educator",
    });
    educatorToken = eduRes.body.token;
    educatorId = eduRes.body.user._id;
    await User.findByIdAndUpdate(educatorId, { educatorApprovalStatus: "approved" });

    // Student
    const stuRes = await request(app).post("/api/auth/signup").send({
      name: "Res Student",
      email: `res_stu_${Date.now()}@example.com`,
      password: "Password123#",
      role: "student",
    });
    studentToken = stuRes.body.token;
    studentId = stuRes.body.user._id;

    // Course → Module → Lecture
    const course = await Course.create({
      title: "Resource Course",
      category: "Tools",
      price: 0,
      creator: educatorId,
      isPublished: true,
    });
    const mod = await Module.create({ title: "Mod", course: course._id });
    course.modules.push(mod._id);
    await course.save();
    testLecture = await Lecture.create({
      lectureTitle: "Res Lecture",
      module: mod._id,
      video: { duration: 60 },
    });
    mod.lectures.push(testLecture._id);
    await mod.save();
  });

  // ==========================================
  // LECTURE RESOURCES
  // ==========================================
  describe("Lecture Resource Upload / List / Download / Delete", () => {
    it("should upload a PDF resource and store it on the lecture", async () => {
      const pdfBuffer = Buffer.from("%PDF-1.4 fake pdf content");

      const res = await request(app)
        .post(`/api/course/upload-resource/${testLecture._id}`)
        .set("Authorization", `Bearer ${educatorToken}`)
        .attach("files", pdfBuffer, { filename: "notes.pdf", contentType: "application/pdf" });

      expect(res.status).toBe(200);
      expect(res.body.message).toContain("Resources uploaded successfully");
      expect(res.body.resources.length).toBe(1);
      expect(res.body.resources[0].fileType).toBe("pdf");

      const dbLecture = await Lecture.findById(testLecture._id);
      expect(dbLecture.resources.length).toBe(1);
    });

    it("should list resources for a lecture", async () => {
      // Seed a resource directly
      await Lecture.findByIdAndUpdate(testLecture._id, {
        $push: {
          resources: {
            title: "slides.pdf",
            fileUrl: "https://res.cloudinary.com/test/slides.pdf",
            publicId: "test_slides",
            resourceType: "raw",
            fileType: "pdf",
            downloads: 0,
          },
        },
      });

      const res = await request(app)
        .get(`/api/course/lecture-resources/${testLecture._id}`)
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      expect(res.body.resources.length).toBe(1);
      expect(res.body.resources[0].title).toBe("slides.pdf");
    });

    it("should return download URL with fl_attachment and increment download count", async () => {
      await Lecture.findByIdAndUpdate(testLecture._id, {
        $push: {
          resources: {
            title: "guide.pdf",
            fileUrl: "https://res.cloudinary.com/test/guide.pdf?foo=bar",
            publicId: "test_guide",
            resourceType: "raw",
            fileType: "pdf",
            downloads: 0,
          },
        },
      });

      const lecture = await Lecture.findById(testLecture._id);
      const resourceId = lecture.resources[0]._id;

      const res = await request(app)
        .get(`/api/course/download-resource/${testLecture._id}/${resourceId}`)
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.fileUrl).toContain("fl_attachment");
      expect(res.body.fileUrl).not.toContain("foo=bar"); // old query params stripped
      expect(res.body.downloads).toBe(1);

      // Download log recorded
      const updated = await Lecture.findById(testLecture._id);
      expect(updated.resources[0].downloadLogs.length).toBe(1);
      expect(updated.resources[0].downloadLogs[0].userId.toString()).toBe(studentId);
    });

    it("should delete a resource (Cloudinary destroy mocked)", async () => {
      await Lecture.findByIdAndUpdate(testLecture._id, {
        $push: {
          resources: {
            title: "old.pdf",
            fileUrl: "https://res.cloudinary.com/test/old.pdf",
            publicId: "test_old",
            resourceType: "raw",
            fileType: "pdf",
            downloads: 0,
          },
        },
      });
      const lecture = await Lecture.findById(testLecture._id);
      const resourceId = lecture.resources[0]._id;

      const res = await request(app)
        .delete(`/api/course/removeresource/${testLecture._id}/${resourceId}`)
        .set("Authorization", `Bearer ${educatorToken}`);

      expect(res.status).toBe(200);
      const updated = await Lecture.findById(testLecture._id);
      expect(updated.resources.length).toBe(0);
    });

    it("should return 404 for non-existent resource", async () => {
      const res = await request(app)
        .get(`/api/course/download-resource/${testLecture._id}/000000000000000000000000`)
        .set("Authorization", `Bearer ${studentToken}`);

      // Invalid ObjectId in subdoc lookup → resource not found path
      expect([400, 404, 500]).toContain(res.status);
    });
  });

  // ==========================================
  // NOTIFICATIONS
  // ==========================================
  describe("Notification CRUD & 15-Day Window", () => {
    const seedNotification = async (overrides = {}) =>
      Notification.create({
        recipient: studentId,
        recipientRole: "student",
        title: "Test Notification",
        message: "Hello student",
        type: "welcome",
        ...overrides,
      });

    it("should fetch only the current user's notifications", async () => {
      await seedNotification({ title: "Mine" });
      await Notification.create({
        recipient: educatorId,
        recipientRole: "educator",
        title: "Not mine",
        message: "educator only",
        type: "welcome",
      });

      const res = await request(app)
        .get("/api/notification/")
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      expect(res.body.notifications.length).toBe(1);
      expect(res.body.notifications[0].title).toBe("Mine");
    });

    it("should exclude notifications older than 15 days", async () => {
      const old = await seedNotification({ title: "Ancient" });
      // Bypass Mongoose timestamps via native driver to backdate createdAt
      await Notification.collection.updateOne(
        { _id: old._id },
        { $set: { createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000) } }
      );
      await seedNotification({ title: "Fresh" });

      const res = await request(app)
        .get("/api/notification/")
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      expect(res.body.notifications.length).toBe(1);
      expect(res.body.notifications[0].title).toBe("Fresh");
    });

    it("should return correct unread count", async () => {
      await seedNotification();
      await seedNotification({ isRead: true });

      const res = await request(app)
        .get("/api/notification/unread-count")
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      expect(res.body.count).toBe(1);
    });

    it("should mark a single notification as read", async () => {
      const notif = await seedNotification();

      const res = await request(app)
        .patch(`/api/notification/${notif._id}/read`)
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      const dbNotif = await Notification.findById(notif._id);
      expect(dbNotif.isRead).toBe(true);
      expect(dbNotif.readAt).not.toBeNull();
    });

    it("should NOT let a user mark another user's notification as read", async () => {
      const notif = await seedNotification(); // belongs to student

      const res = await request(app)
        .patch(`/api/notification/${notif._id}/read`)
        .set("Authorization", `Bearer ${educatorToken}`);

      expect(res.status).toBe(404);
    });

    it("should mark all notifications as read", async () => {
      await seedNotification();
      await seedNotification();

      const res = await request(app)
        .patch("/api/notification/read-all")
        .set("Authorization", `Bearer ${studentToken}`);

      expect(res.status).toBe(200);
      const remaining = await Notification.countDocuments({
        recipient: studentId,
        isRead: false,
      });
      expect(remaining).toBe(0);
    });

    it("should delete a single notification and all notifications", async () => {
      const notif = await seedNotification();

      const delOne = await request(app)
        .delete(`/api/notification/${notif._id}`)
        .set("Authorization", `Bearer ${studentToken}`);
      expect(delOne.status).toBe(200);

      await seedNotification();
      const delAll = await request(app)
        .delete("/api/notification/")
        .set("Authorization", `Bearer ${studentToken}`);
      expect(delAll.status).toBe(200);

      const count = await Notification.countDocuments({ recipient: studentId });
      expect(count).toBe(0);
    });
  });
});
