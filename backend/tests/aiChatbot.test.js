import { describe, it, expect, beforeEach, afterEach } from "vitest";
import request from "supertest";
import app from "../app.js";
import Course from "../models/courseModel.js";
import Module from "../models/moduleModel.js";
import Lecture from "../models/lectureModel.js";
import Chat from "../models/chatboatModel.js";

describe("🤖 Phase 7: AI Chatbot — Config & Authorization Tests", () => {
  let student1Token;
  let student1Id;
  let student2Token;
  let student2Id;
  let testLecture;
  let savedChatId;

  const originalKey = process.env.GEMINI_API_KEY;

  beforeEach(async () => {
    const s1 = await request(app).post("/api/auth/signup").send({
      name: "Chat Student 1",
      email: `chat_s1_${Date.now()}@example.com`,
      password: "Password123#",
      role: "student",
    });
    student1Token = s1.body.token;
    student1Id = s1.body.user._id;

    const s2 = await request(app).post("/api/auth/signup").send({
      name: "Chat Student 2",
      email: `chat_s2_${Date.now()}@example.com`,
      password: "Password123#",
      role: "student",
    });
    student2Token = s2.body.token;
    student2Id = s2.body.user._id;

    const course = await Course.create({
      title: "AI Course",
      category: "AI",
      price: 0,
      creator: student1Id,
      isPublished: true,
    });
    const mod = await Module.create({ title: "M1", course: course._id });
    testLecture = await Lecture.create({
      lectureTitle: "AI Lecture",
      module: mod._id,
      video: { duration: 100 },
    });
    mod.lectures.push(testLecture._id);
    await mod.save();
  });

  afterEach(() => {
    if (originalKey === undefined) {
      delete process.env.GEMINI_API_KEY;
    } else {
      process.env.GEMINI_API_KEY = originalKey;
    }
  });

  // ==========================================
  // CONFIG ERROR HANDLING
  // ==========================================
  describe("POST /api/chatbot/chat — Missing API Key", () => {
    it("should return 500 with clear message when GEMINI_API_KEY is not set", async () => {
      delete process.env.GEMINI_API_KEY;

      const res = await request(app)
        .post("/api/chatbot/chat")
        .set("Authorization", `Bearer ${student1Token}`)
        .send({ message: "Explain hooks", lectureId: testLecture._id.toString() });

      expect(res.status).toBe(500);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain("GEMINI_API_KEY");
    });
  });

  // ==========================================
  // CHAT HISTORY AUTHORIZATION (P1)
  // ==========================================
  describe("Chat History Isolation Between Users", () => {
    beforeEach(async () => {
      // Student 1 saves a chat
      const save = await request(app)
        .post("/api/chatbot/save")
        .set("Authorization", `Bearer ${student1Token}`)
        .send({
          lectureId: testLecture._id.toString(),
          lectureTitle: testLecture.lectureTitle,
          messages: [
            { role: "user", content: "What is state?" },
            { role: "assistant", content: "State is data..." },
          ],
        });
      savedChatId = save.body.chat._id;
    });

    it("should NOT leak another student's chat history", async () => {
      const res = await request(app)
        .get(`/api/chatbot/history/${testLecture._id}`)
        .set("Authorization", `Bearer ${student2Token}`);

      expect(res.status).toBe(200);
      expect(res.body.chats.length).toBe(0); // student2 has no chats
    });

    it("should return 404 when student2 tries to fetch student1's chat by ID", async () => {
      const res = await request(app)
        .get(`/api/chatbot/chat/${savedChatId}`)
        .set("Authorization", `Bearer ${student2Token}`);

      expect(res.status).toBe(404);
      expect(res.body.message).toContain("Chat not found");
    });

    it("should allow owner to fetch their own chat", async () => {
      const res = await request(app)
        .get(`/api/chatbot/chat/${savedChatId}`)
        .set("Authorization", `Bearer ${student1Token}`);

      expect(res.status).toBe(200);
      expect(res.body.chat._id).toBe(savedChatId);
    });

    it("should prevent student2 from deleting student1's chat", async () => {
      const res = await request(app)
        .delete(`/api/chatbot/chat/${savedChatId}`)
        .set("Authorization", `Bearer ${student2Token}`);

      expect(res.status).toBe(404);

      // Chat must still exist
      const chat = await Chat.findById(savedChatId);
      expect(chat).not.toBeNull();
    });

    it("should toggle favorite only for the chat owner", async () => {
      const res = await request(app)
        .put(`/api/chatbot/favorite/${savedChatId}`)
        .set("Authorization", `Bearer ${student2Token}`);

      expect(res.status).toBe(404);
    });
  });
});
