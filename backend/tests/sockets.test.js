import { describe, it, expect, beforeAll, afterAll } from "vitest";
import http from "http";
import { io as ioc } from "socket.io-client";
import { initializeSocketServer } from "../sockets/index.js";
import {
  initializeSocket,
  emitNotification,
  emitUnreadCount,
  getIO,
} from "../service/socketNotificationService.js";

describe("⚡ Phase 7: Socket.io Realtime Tests", () => {
  let server;
  let port;
  let client;

  beforeAll(async () => {
    server = http.createServer();
    const io = initializeSocketServer(server);
    initializeSocket(io);

    await new Promise((resolve) => server.listen(0, resolve));
    port = server.address().port;
  });

  afterAll(async () => {
    if (client) client.close();
    await new Promise((resolve) => server.close(resolve));
  });

  const connectClient = () =>
    new Promise((resolve, reject) => {
      const c = ioc(`http://localhost:${port}`, { transports: ["websocket"] });
      c.on("connect", () => resolve(c));
      c.on("connect_error", reject);
      setTimeout(() => reject(new Error("Socket connect timeout")), 5000);
    });

  it("should connect a client and join a user room", async () => {
    client = await connectClient();
    expect(client.connected).toBe(true);

    client.emit("join", "user_123");
    // Give server a tick to process
    await new Promise((r) => setTimeout(r, 100));
  });

  it("should emit new-notification only to the joined user's room", async () => {
    const received = [];
    client.on("new-notification", (n) => received.push(n));

    const io = getIO();
    const notif = { title: "Test", message: "Hello" };
    emitNotification("user_123", notif);

    await new Promise((r) => setTimeout(r, 300));
    expect(received.length).toBe(1);
    expect(received[0]).toEqual(notif);

    // Emit to a different user — should NOT reach this client
    emitNotification("user_999", { title: "Other" });
    await new Promise((r) => setTimeout(r, 300));
    expect(received.length).toBe(1); // still 1 — room isolation works
  });

  it("should emit unread-count to the correct room", async () => {
    const counts = [];
    client.on("unread-count", (c) => counts.push(c));

    emitUnreadCount("user_123", 5);
    await new Promise((r) => setTimeout(r, 300));

    expect(counts).toContain(5);
  });

  it("should handle client disconnect cleanly", async () => {
    const c2 = await connectClient();
    c2.emit("join", "user_456");
    await new Promise((r) => setTimeout(r, 100));

    c2.close();
    await new Promise((r) => setTimeout(r, 200));

    // Server should still be healthy — emit to user_123 still works
    const received = [];
    client.on("new-notification", (n) => received.push(n));
    emitNotification("user_123", { title: "After disconnect" });
    await new Promise((r) => setTimeout(r, 300));
    expect(received.length).toBeGreaterThanOrEqual(1);
  });
});
