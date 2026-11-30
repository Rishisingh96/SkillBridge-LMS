import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import crypto from "crypto";
import app from "../app.js";
import Course from "../models/courseModel.js";
import Module from "../models/moduleModel.js";
import Lecture from "../models/lectureModel.js";
import LectureProgress from "../models/lectureProgressModel.js";
import Coupon from "../models/couponModel.js";
import Enrollment from "../models/enrollmentModel.js";
import Review from "../models/reviewModel.js";
import User from "../models/userModel.js";

describe("🚨 Phase 7: Security Negative-Path & Exploit Tests", () => {
  let studentToken;
  let studentId;
  let educatorId;
  let paidCourse;
  let freeCourse;
  let testLecture;

  const signPayload = (orderId, paymentId) =>
    crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "test_razorpay_secret_key_12345")
      .update(orderId + "|" + paymentId)
      .digest("hex");

  beforeEach(async () => {
    process.env.RAZORPAY_KEY_SECRET = "test_razorpay_secret_key_12345";

    const studentRes = await request(app).post("/api/auth/signup").send({
      name: "Sec Student",
      email: `sec_student_${Date.now()}@example.com`,
      password: "Password123#",
      role: "student",
    });
    studentToken = studentRes.body.token;
    studentId = studentRes.body.user._id;

    const educatorRes = await request(app).post("/api/auth/signup").send({
      name: "Sec Educator",
      email: `sec_edu_${Date.now()}@example.com`,
      password: "Password123#",
      role: "educator",
    });
    educatorId = educatorRes.body.user._id;

    paidCourse = await Course.create({
      title: "Paid Security Course",
      category: "Security",
      price: 999,
      creator: educatorId,
      isPublished: true,
    });

    freeCourse = await Course.create({
      title: "Free Security Course",
      category: "Security",
      price: 0,
      creator: educatorId,
      isPublished: true,
    });

    const mod = await Module.create({ title: "Mod 1", course: freeCourse._id });
    testLecture = await Lecture.create({
      lectureTitle: "Lecture 1",
      module: mod._id,
      video: { duration: 100 },
    });
    mod.lectures.push(testLecture._id);
    await mod.save();
  });

  // ==========================================
  // PAYMENT REPLAY ATTACK (P0)
  // ==========================================
  describe("POST /api/order/verifypayment — Replay Protection", () => {
    it("should reject reusing the same razorpay_payment_id for a second course", async () => {
      const secondPaidCourse = await Course.create({
        title: "Second Paid Course",
        category: "Security",
        price: 499,
        creator: educatorId,
        isPublished: true,
      });

      const orderId = "order_REPLAY_TEST_1";
      const paymentId = "pay_REPLAY_TEST_1";
      const signature = signPayload(orderId, paymentId);

      // First payment — succeeds
      const first = await request(app)
        .post("/api/order/verifypayment")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
          courseId: paidCourse._id.toString(),
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          razorpay_signature: signature,
        });
      expect(first.status).toBe(200);

      // Replay same payment_id for another course — must be rejected
      const replay = await request(app)
        .post("/api/order/verifypayment")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
          courseId: secondPaidCourse._id.toString(),
          razorpay_order_id: "order_REPLAY_TEST_2",
          razorpay_payment_id: paymentId, // SAME payment id!
          razorpay_signature: signPayload("order_REPLAY_TEST_2", paymentId),
        });

      expect(replay.status).toBe(400);
      expect(replay.body.message).toContain("already used");

      // Second course must NOT be enrolled
      const enrollments = await Enrollment.countDocuments({
        user: studentId,
        course: secondPaidCourse._id,
      });
      expect(enrollments).toBe(0);
    });
  });

  // ==========================================
  // PROGRESS SPOOFING (P1)
  // ==========================================
  describe("POST /api/course/progress/update — Spoofing Guards", () => {
    it("should reject negative currentPosition", async () => {
      const res = await request(app)
        .post("/api/course/progress/update")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ lectureId: testLecture._id.toString(), currentPosition: -50 });

      expect(res.status).toBe(400);
    });

    it("should reject currentPosition greater than lecture duration (fake 100%)", async () => {
      const res = await request(app)
        .post("/api/course/progress/update")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ lectureId: testLecture._id.toString(), currentPosition: 999999 });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("exceed lecture duration");

      // No progress record should be created
      const progress = await LectureProgress.findOne({
        user: studentId,
        lecture: testLecture._id,
      });
      expect(progress).toBeNull();
    });

    it("should accept valid position and cap progressPercent at 100", async () => {
      const res = await request(app)
        .post("/api/course/progress/update")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ lectureId: testLecture._id.toString(), currentPosition: 96 });

      expect(res.status).toBe(200);
      // 96/100 = 96% → below 95%? 96 >= 95 → auto-complete
      expect(res.body.progress.completed).toBe(true);
    });
  });

  // ==========================================
  // COUPON LIMITS & SCOPE (P1)
  // ==========================================
  describe("POST /api/coupon/apply — Abuse Cases", () => {
    it("should reject coupon whose usage limit is exhausted", async () => {
      await Coupon.create({
        code: "MAXEDOUT",
        discountType: "fixed",
        discountValue: 100,
        expiryDate: new Date(Date.now() + 86400000),
        usageLimit: 5,
        usedCount: 5, // already exhausted
        isActive: true,
        createdBy: educatorId,
        creatorRole: "educator",
      });

      const res = await request(app)
        .post("/api/coupon/apply")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ code: "MAXEDOUT", courseId: paidCourse._id.toString() });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("usage limit reached");
    });

    it("should reject 'specific' coupon applied to a non-applicable course", async () => {
      await Coupon.create({
        code: "ONLYCOURSE1",
        discountType: "percentage",
        discountValue: 20,
        expiryDate: new Date(Date.now() + 86400000),
        usageLimit: 100,
        couponFor: "specific",
        applicableCourses: [freeCourse._id], // only valid for freeCourse
        isActive: true,
        createdBy: educatorId,
        creatorRole: "educator",
      });

      const res = await request(app)
        .post("/api/coupon/apply")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ code: "ONLYCOURSE1", courseId: paidCourse._id.toString() });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("not valid for this course");
    });

    it("should reject coupon when course price is below minPurchase", async () => {
      await Coupon.create({
        code: "BIGMIN",
        discountType: "fixed",
        discountValue: 50,
        minPurchase: 5000,
        expiryDate: new Date(Date.now() + 86400000),
        usageLimit: 100,
        isActive: true,
        createdBy: educatorId,
        creatorRole: "educator",
      });

      const res = await request(app)
        .post("/api/coupon/apply")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ code: "BIGMIN", courseId: paidCourse._id.toString() }); // price 999 < 5000

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Minimum purchase");
    });
  });

  // ==========================================
  // REVIEW ABUSE (P1)
  // ==========================================
  describe("POST /api/review/createreview — Enrollment Gate", () => {
    it("should reject review from a non-enrolled student (403)", async () => {
      const res = await request(app)
        .post("/api/review/createreview")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
          courseId: freeCourse._id.toString(),
          rating: 5,
          comment: "Fake review without enrolling",
        });

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("Enroll in the course");

      const reviewCount = await Review.countDocuments({ user: studentId });
      expect(reviewCount).toBe(0);
    });

    it("should reject out-of-range ratings", async () => {
      // Enroll first (free course)
      await request(app)
        .post(`/api/enrollment/enroll/${freeCourse._id}`)
        .set("Authorization", `Bearer ${studentToken}`);

      const res = await request(app)
        .post("/api/review/createreview")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({
          courseId: freeCourse._id.toString(),
          rating: 10, // invalid — schema max is 5
          comment: "Inflated rating",
        });

      // Mongoose validation should reject (500 via errorHandler) or 400
      expect([400, 500]).toContain(res.status);
    });
  });
});
