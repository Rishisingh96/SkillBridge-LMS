import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../app.js";
import User from "../models/userModel.js";
import BlogCategory from "../models/blogCategoryModel.js";
import BlogCourse from "../models/blogCourseModel.js";
import BlogModel from "../models/blogModelModel.js";
import BlogTopic from "../models/blogTopicModel.js";

describe("📝 Phase 7: Blog CMS Hierarchy Tests", () => {
  let educatorToken;
  let educatorId;
  let studentToken;
  let categoryId;
  let courseId;
  let modelId;
  let topicId;

  beforeEach(async () => {
    // Approved educator
    const eduRes = await request(app).post("/api/auth/signup").send({
      name: "Blog Educator",
      email: `blog_edu_${Date.now()}@example.com`,
      password: "Password123#",
      role: "educator",
    });
    educatorToken = eduRes.body.token;
    educatorId = eduRes.body.user._id;
    await User.findByIdAndUpdate(educatorId, { educatorApprovalStatus: "approved" });

    // Student (no educator role)
    const stuRes = await request(app).post("/api/auth/signup").send({
      name: "Blog Student",
      email: `blog_stu_${Date.now()}@example.com`,
      password: "Password123#",
      role: "student",
    });
    studentToken = stuRes.body.token;

    // Build hierarchy: Category → Course → Model → Topic (all unpublished)
    const catRes = await request(app)
      .post("/api/blog/category/create")
      .set("Authorization", `Bearer ${educatorToken}`)
      .send({ name: "Web Dev", slug: `web-dev-${Date.now()}`, description: "Web tutorials" });
    expect(catRes.status).toBe(201);
    categoryId = catRes.body.blogCategory._id;

    const courseRes = await request(app)
      .post(`/api/blog/course/create/${categoryId}`)
      .set("Authorization", `Bearer ${educatorToken}`)
      .send({ name: "React Course", slug: `react-course-${Date.now()}` });
    expect(courseRes.status).toBe(201);
    courseId = courseRes.body.blogCourse._id;

    const modelRes = await request(app)
      .post(`/api/blog/model/create/${courseId}`)
      .set("Authorization", `Bearer ${educatorToken}`)
      .send({ title: "React Basics", slug: `react-basics-${Date.now()}` });
    expect(modelRes.status).toBe(201);
    modelId = modelRes.body.blogModel._id;

    const topicRes = await request(app)
      .post(`/api/blog/topic/create/${modelId}`)
      .set("Authorization", `Bearer ${educatorToken}`)
      .send({
        title: "Hooks Deep Dive",
        slug: `hooks-deep-dive-${Date.now()}`,
        content: "## useState and useEffect explained",
        excerpt: "Learn hooks",
        tags: ["react", "hooks"],
      });
    expect(topicRes.status).toBe(201);
    topicId = topicRes.body.blogTopic._id;
  });

  // ==========================================
  // RBAC
  // ==========================================
  describe("Blog RBAC", () => {
    it("should reject student from creating blog category (403)", async () => {
      const res = await request(app)
        .post("/api/blog/category/create")
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ name: "Hack", slug: "hack" });

      expect(res.status).toBe(403);
    });

    it("should reject unauthenticated blog creation (401)", async () => {
      const res = await request(app)
        .post("/api/blog/category/create")
        .send({ name: "Anon", slug: "anon" });

      expect(res.status).toBe(401);
    });
  });

  // ==========================================
  // HIERARCHY LINKS
  // ==========================================
  describe("Hierarchy Integrity", () => {
    it("should link child IDs into parent arrays (category→course→model→topic)", async () => {
      const cat = await BlogCategory.findById(categoryId);
      expect(cat.blogCourses.map(String)).toContain(courseId);

      const course = await BlogCourse.findById(courseId);
      expect(course.blogModels.map(String)).toContain(modelId);
      expect(course.blogCategory.toString()).toBe(categoryId);

      const model = await BlogModel.findById(modelId);
      expect(model.blogTopics.map(String)).toContain(topicId);
      expect(model.blogCourse.toString()).toBe(courseId);

      const topic = await BlogTopic.findById(topicId);
      expect(topic.blogModel.toString()).toBe(modelId);
    });

    it("should return 404 when creating course under non-existent category", async () => {
      const res = await request(app)
        .post(`/api/blog/course/create/000000000000000000000000`)
        .set("Authorization", `Bearer ${educatorToken}`)
        .send({ name: "Orphan", slug: "orphan" });

      expect(res.status).toBe(404);
    });
  });

  // ==========================================
  // PUBLISH VISIBILITY
  // ==========================================
  describe("Publish & Public Visibility", () => {
    it("should hide unpublished category from public listing", async () => {
      const res = await request(app).get("/api/blog/categories");
      expect(res.status).toBe(200);
      expect(res.body.blogCategories.find((c) => c._id === categoryId)).toBeUndefined();
    });

    it("should show category after publish toggle", async () => {
      await request(app)
        .put(`/api/blog/category/publish/${categoryId}`)
        .set("Authorization", `Bearer ${educatorToken}`);

      const res = await request(app).get("/api/blog/categories");
      expect(res.body.blogCategories.find((c) => c._id === categoryId)).toBeDefined();
    });

    it("should increment topic views on public fetch", async () => {
      const before = await BlogTopic.findById(topicId);
      const viewsBefore = before.views;

      await request(app).get(`/api/blog/topic/${topicId}`);
      const after = await BlogTopic.findById(topicId);
      expect(after.views).toBe(viewsBefore + 1);
    });
  });

  // ==========================================
  // TOPIC INTERACTIONS (likes/comments)
  // ==========================================
  describe("Topic Likes & Comments", () => {
    it("should toggle like on a blog topic", async () => {
      const like = await request(app)
        .put(`/api/blog/topic/like/${topicId}`)
        .set("Authorization", `Bearer ${studentToken}`);

      expect(like.status).toBe(200);
      expect(like.body.liked).toBe(true);
      expect(like.body.likesCount).toBe(1);

      // Unlike
      const unlike = await request(app)
        .put(`/api/blog/topic/like/${topicId}`)
        .set("Authorization", `Bearer ${studentToken}`);
      expect(unlike.body.liked).toBe(false);
    });

    it("should add and reply to comments on a topic", async () => {
      const commentRes = await request(app)
        .post(`/api/blog/topic/comment/${topicId}`)
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ message: "Great article!" });

      expect(commentRes.status).toBe(201);
      const commentId = commentRes.body.comment._id;

      const replyRes = await request(app)
        .post(`/api/blog/topic/comment/reply/${topicId}/${commentId}`)
        .set("Authorization", `Bearer ${educatorToken}`)
        .send({ message: "Thanks! More coming soon." });

      expect(replyRes.status).toBe(201);
    });

    it("should reject empty comment", async () => {
      const res = await request(app)
        .post(`/api/blog/topic/comment/${topicId}`)
        .set("Authorization", `Bearer ${studentToken}`)
        .send({ message: "" });

      // message "" is falsy → 400
      expect(res.status).toBe(400);
    });
  });

  // ==========================================
  // DELETION — PARENT CLEANUP
  // ==========================================
  describe("Deletion & Orphan Prevention", () => {
    it("should remove blog course reference when topic's model is deleted", async () => {
      const del = await request(app)
        .delete(`/api/blog/model/${modelId}`)
        .set("Authorization", `Bearer ${educatorToken}`);
      expect(del.status).toBe(200);

      const course = await BlogCourse.findById(courseId);
      expect(course.blogModels.map(String)).not.toContain(modelId);
    });

    it("should remove blog model reference when course is deleted", async () => {
      const del = await request(app)
        .delete(`/api/blog/course/${courseId}`)
        .set("Authorization", `Bearer ${educatorToken}`);
      expect(del.status).toBe(200);

      const cat = await BlogCategory.findById(categoryId);
      expect(cat.blogCourses.map(String)).not.toContain(courseId);
    });
  });
});
