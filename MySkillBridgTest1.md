# 🧪 SkillBridge-LMS Testing — Complete Deep-Dive Guide

> **Purpose:** Yeh file tumhare liye hai taaki agar kabhi testing dobara seekhni ho ya khud se karna ho, toh pura journey samajh aaye — starting se end tak, har concept ke saath.

---

## 📖 PART 1: Testing Kya Hai? (Base Concept)

### Simple Definition
**Testing** = code likhne ke baad verify karna ki code sahi kaam kar raha hai ya nahi. Jaise car banane ke baad engine start karke dekho chalta hai ya nahi.

### Testing ke Types (Pyramid)

```
        ╱╲
       ╱E2E╲        ← Kam tests, slow, real browser (Playwright)
      ╱─────╲
     ╱Integr.╲      ← Medium tests, API + DB ek saath (Supertest + MongoDB)
    ╱─────────╲
   ╱  Unit    ╲     ← Sabse zyada tests, ek function/component alone (Vitest)
  ╱─────────────╲
```

| Type | Kya test hota hai | Example | Tool (tumhara project) |
|---|---|---|---|
| **Unit Testing** | Ek function/component alone | `add(2,3)` → 5? | Vitest + React Testing Library |
| **Integration Testing** | Multiple parts ek saath — API + real DB | Signup → user DB mein save hua? | Vitest + Supertest + MongoMemoryServer |
| **E2E Testing** | Poora flow real browser mein | Login → buy → watch → certificate | Playwright |
| **Manual Testing** | Human khud try kare | Postman se API hit karna | Postman |
| **Automation Testing** | ⚠️ Type nahi, APPROACH hai — kisi bhi test ko script se automate karna | `npm test` se 137 tests ek saath | Vitest, Playwright |

**Key confusion clear:** JUnit, Vitest, Jest, Selenium — ye sab *tools/frameworks* hain, testing *types* nahi. JUnit sirf Java ka hai; JS mein Vitest/Jest hai.

---

## 🏗️ PART 2: Project Setup — Testing Infrastructure Kaise bani

### Step 1: Test Runner install kiya (Vitest kyun?)

```bash
cd backend
npm i -D vitest supertest mongodb-memory-server socket.io-client
```

**Kyun Vitest?**
- Project `"type": "module"` (ESM) use karta hai — Vitest ESM ko naturally support karta hai, Jest ko Babel transform chahiye padta
- Vite ke saath same config — frontend aur backend dono mein same runner
- Fast — Jest se 3-5x tez

**Kyun Supertest?**
- Real HTTP request bhejta hai Express app pe bina server start kiye:
```js
const res = await request(app).post("/api/auth/signup").send({...});
// app = Express instance, seedha function call hota hai internally
```

**Kyun MongoMemoryServer?**
- Real MongoDB ki jagah **in-memory MongoDB** chalata hai — tests fast aur safe (real DB touch nahi hoti)

### Step 2: `vitest.config.js` banaya

```js
// backend/vitest.config.js
export default defineConfig({
  test: {
    globals: true,              // describe/it/expect globally available
    environment: "node",        // backend ke liye node env (browser nahi)
    setupFiles: ["./tests/setup.js"],  // har test file se pehle yeh chalta hai
    testTimeout: 60000,         // MongoMemoryServer download slow ho sakta hai
    hookTimeout: 90000,
  },
});
```

### Step 3: `tests/setup.js` — Global Setup (Sabse Important File)

```js
// backend/tests/setup.js — har test file ke liye yeh lifecycle chalta hai

beforeAll(async () => {
  // 1. In-memory MongoDB start karo
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  // 2. Har test ke BAAD saara DB data delete — test isolation!
  for (const key in mongoose.connection.collections) {
    await collections[key].deleteMany({});
  }
});

afterAll(async () => {
  // 3. Sab finish → DB band karo
  await mongoose.disconnect();
  await mongoServer.stop();
});
```

**Test Isolation kya hai?** Har test apne aap ko clean DB milti hai — test A ka data test B ko affect nahi karta. Bina iske tests order-dependent ho jaate aur flaky fail hote.

**External services mock kiye:**
```js
vi.mock("../config/sendMail.js", () => ({
  default: vi.fn().mockResolvedValue({ success: true }),  // real email nahi jayega
}));
```

### Step 4: package.json scripts

```json
"test": "vitest run",      // saare tests ek baar chalao
"test:watch": "vitest"     // development mein watch mode
```

### Frontend setup (alag)

```js
// frontend/vitest.config.js
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",              // browser-like fake DOM
    setupFiles: ['./src/test/setup.js'], // jest-dom matchers
  },
});
```

---

## 🧪 PART 3: Testing Pattern — Ek Test Kaise Likhte Hain

### Standard Structure (jo maine follow kiya)

```js
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../app.js";          // Express app directly import
import User from "../models/userModel.js";  // DB models direct access ke liye

describe("🔐 Auth Tests", () => {     // describe = test group

  beforeEach(async () => {
    // Har test se pehle fresh user/course banao
    const res = await request(app).post("/api/auth/signup").send({...});
    token = res.body.token;
  });

  it("should do something", async () => {   // it = ek test case
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email, password });

    expect(res.status).toBe(200);           // assertion = check
    expect(res.body.success).toBe(true);
  });
});
```

### 3 Tarsike Data Banate Hain

| Method | Kab use | Example |
|---|---|---|
| **API se** (recommended) | Real flow test karna ho | `request(app).post("/api/auth/signup")` |
| **Model se direct** | Setup fast chahiye | `await User.create({...})` — admin banane ke liye (kyunki signup se admin nahi banta) |
| **DB mein update** | Edge case simulate | `User.findOneAndUpdate({isBanned: true})` |

### Token/Auth kaise pass karte hain

```js
.set("Authorization", `Bearer ${token}`)   // Bearer token header mein
```

Middleware `isAuth.js` token verify karta hai → `req.userId` set hota hai → controller use karta hai.

---

## 📂 PART 4: Maine Kaunse Tests Likhe — File-by-File Breakdown

### Backend: `backend/tests/` (16 files, 137 tests)

| # | File | Kya test kiya | Pattern/Coverage |
|---|---|---|---|
| 1 | `auth.test.js` | Signup, login, logout, RBAC | Password hashing check, password response mein nahi aana, banned user 403 |
| 2 | `authOtp.test.js` | OTP flow, Google OAuth, session guard | OTP expiry/reuse, role:"admin" injection, googleauth new/existing/banned, **sessionId single-device** |
| 3 | `adminModeration.test.js` | Admin user management | Ban→token instantly blocked, unban, role change, admin self-protection |
| 4 | `security.test.js` | Exploit/negative tests | **Payment replay**, progress spoofing, coupon abuse, review without enrollment |
| 5 | `userProfile.test.js` | Profile & password | getcurrentuser (no password leak), updateprofile + photo (Cloudinary mocked), changepassword |
| 6 | `course.test.js` | Course CRUD | Create, modules, lectures, publish/unpublish, public catalog |
| 7 | `educatorApproval.test.js` | Educator workflow | Registration → admin approve/reject → Google auth role protection |
| 8 | `payment.test.js` | Payments & coupons | Free/paid enrollment, Razorpay HMAC verify, coupon apply/expiry |
| 9 | `progress.test.js` | Learning progress | Progress update, resume playback, quiz authoring |
| 10 | `certificate.test.js` | PDF certificates | Eligibility (70%+ progress), generate, download, idempotent |
| 11 | `community.test.js` | Comments, reviews, chatbot | Comment/reply/like, review (ab enrollment required), save chat |
| 12 | `aiChatbot.test.js` | AI chatbot security | Missing GEMINI_API_KEY, chat history isolation between users |
| 13 | `resourcesNotifications.test.js` | Files & notifications | Resource upload/download/delete (Cloudinary mocked), notification CRUD + 15-day filter |
| 14 | `blogCms.test.js` | Blog CMS | Hierarchy Category→Course→Model→Topic, publish visibility, likes/comments, orphan prevention |
| 15 | `sockets.test.js` | Socket.io realtime | Real socket connect/join/emit/room-isolation/disconnect |
| 16 | `videoProcessing.test.js` | FFmpeg | Missing file + corrupted file rejection |

### Frontend: `frontend/src/` (4 files, 18 tests)

| File | Kya test kiya |
|---|---|
| `userSlice.test.js` | setUserData, clearUserData (logout pe data leak nahi) |
| `progressSlice.test.js` | Progress state management |
| `CourseCard.test.jsx` | React component render (RTL) |
| `slices.test.js` | course/lecture/module/review/enrollment slices — reducers + thunk fulfilled actions |

### E2E: `frontend/e2e/smoke.spec.js` (3 tests)

Playwright se real Chromium browser mein: homepage load, login page reachable, guest protected route se redirect.

---

## 🐛 PART 5: Testing ke Dauraan 4 REAL BUGS Mile (Most Important Lesson!)

Ye sabse valuable part hai — **testing sirf pass/fail nahi, bugs dhundhti hai**:

### Bug 1: Payment Replay Attack (P0 — Critical)
- **Problem:** `VerifyPayment` mein check nahi tha ki same `razorpay_payment_id` pehle use ho chuka hai. Attacker ek payment se multiple courses free mein le sakta tha.
- **Fix:** `orderController.js` mein replay check add kiya — `Enrollment.findOne({paymentId})` → agar mila to 400.
- **Test:** `security.test.js` — same payment_id do courses pe → second rejected.

### Bug 2: Review Without Enrollment (P1)
- **Problem:** `createReview` mein enrollment check nahi tha — koi bhi bina course khareede review kar sakta tha.
- **Fix:** `reviewController.js` mein `Enrollment.findOne({status:"active"})` check add kiya → 403.
- **Test:** `security.test.js` + `community.test.js` update.

### Bug 3: Progress Spoofing (P1)
- **Problem:** `updateLectureProgress` mein `currentPosition` validation nahi thi — `999999` bhejke fake 100% completion → free certificate!
- **Fix:** `progressController.js` mein validation — negative reject, duration se zyada reject.
- **Test:** `security.test.js` — negative/huge position → 400.

### Bug 4: Single-Device Session Not Enforced (P1)
- **Problem:** JWT mein `sessionId` claim nahi tha — "single device login" feature likha tha par actually kaam nahi karta tha. Purana token hamesha valid rehta.
- **Fix:** `token.js` mein sessionId claim, `authController.js` mein pass, `isAuth.js` mein compare → mismatch pe 401.
- **Test:** `authOtp.test.js` — login twice → old token 401.

**Lesson:** Good tests sirf "happy path" nahi test karte — **negative/security cases** sabse zyada bugs pakadte hain.

---

## 🔧 PART 6: Advanced Testing Techniques Jo Use Kiye

### 1. Mocking External Services
```js
// Cloudinary (file upload) — real API call nahi, fake response
vi.mock("cloudinary", () => ({
  v2: {
    config: vi.fn(),
    uploader: {
      upload: vi.fn().mockResolvedValue({ secure_url: "...", public_id: "..." }),
      destroy: vi.fn().mockResolvedValue({ result: "ok" }),
    },
  },
}));
```

### 2. Direct DB Manipulation for Edge Cases
```js
// Banned user simulate
await User.findOneAndUpdate({ email }, { isBanned: true });

// Expired session simulate
await User.findOneAndUpdate({ email }, { sessionExpiresAt: new Date(Date.now() - 1000) });

// Old notification simulate (15-day filter test)
await Notification.collection.updateOne({_id}, {$set: {createdAt: pastDate}});
```

### 3. HMAC Signature Generation (Payment test)
```js
const signature = crypto
  .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
  .update(orderId + "|" + paymentId)
  .digest("hex");
// Yeh real Razorpay jaisa valid signature banata hai
```

### 4. Real Socket.io Testing
```js
// Actual HTTP server + socket.io + client connect
server = http.createServer();
const io = initializeSocketServer(server);
initializeSocket(io);
await server.listen(0);
client = ioc(`http://localhost:${port}`);  // real websocket connection
client.emit("join", "user_123");
emitNotification("user_123", notif);  // verify client receives
```

### 5. Redux Thunk Testing (bina real API call)
```js
// Thunk ka fulfilled action manually dispatch karo
const state = reducer(undefined, {
  type: fetchPublishedCourses.fulfilled.type,  // thunk ka type string
  payload: courses,
});
expect(state.courseData).toEqual(courses);
```

### 6. File Upload Testing (supertest)
```js
.attach("photo", pngBuffer, { filename: "avatar.png", contentType: "image/png" })
// Real file buffer bhejta hai multipart form mein
```

---

## 🚀 PART 7: CI/CD — Auto Testing on GitHub

`.github/workflows/test.yml` banaya — har `git push` pe:

```yaml
name: Tests
on: [push, pull_request]
jobs:
  backend-tests:
    steps:
      - run: npm ci      # clean install
      - run: npm test    # vitest run
  frontend-tests:
    steps:
      - run: npm ci
      - run: npm test
```

**Fayda:** Developer push kare → agar test fail → GitHub pe red cross → pata chal gaya kuch toota.

---

## 📋 PART 8: Testing Checklist — Kab Kya Test Karna Hai

### Har Naye Feature ke liye:
- [ ] Happy path (sahi input → sahi output)
- [ ] Missing/invalid input → 400/404
- [ ] Unauthorized access → 401/403
- [ ] Duplicate/race conditions
- [ ] Edge cases (empty, null, max values, expired)
- [ ] Security (injection, replay, privilege escalation)

### Real Project mein priority:
1. **P0:** Auth, payments, certificates, role escalation
2. **P1:** Profile, enrollment, progress, reviews
3. **P2:** Blog, notifications, socket, video processing

---

## 🎯 PART 9: Agar Khud Dobara Karna Ho — Step-by-Step

```bash
# 1. Backend setup
cd backend
npm i -D vitest supertest mongodb-memory-server

# 2. vitest.config.js banao (upar wala copy karo)

# 3. tests/setup.js banao (MongoMemoryServer + cleanup)

# 4. Pehla test likho — auth.test.js jaisa

# 5. Run karo
touch tests/sample.test.js  # empty file
npm test                     # dekho setup kaam kar raha?

# 6. Ek endpoint test karo — POST /api/auth/signup

# 7. Baaki endpoints ke liye same pattern repeat

# 8. Frontend mein same — vitest + RTL + jsdom

# 9. CI mein add karo — .github/workflows/test.yml
```

**Golden rule:** Ek test file se pattern establish karo → phir usi pattern se baaki files banao.
