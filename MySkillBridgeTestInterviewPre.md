# 🎤 SkillBridge-LMS Testing — Interview Preparation Guide

> **Purpose:** Yeh file interview ke liye hai — testing se related questions, unke answers, aur tumhare project ke real examples ke saath. Sab kuch English + Hinglish mix mein.

---

## 📚 PART 1: Testing Fundamentals (Basic Questions)

### Q1: Testing kya hai? Types batao.

**A:** Testing = verify karna ki code sahi kaam kar raha hai. Types:
- **Unit Testing** — ek function/component alone
- **Integration Testing** — multiple modules ek saath (API + DB)
- **E2E Testing** — poora flow real browser mein
- **Manual Testing** — human khud try kare
- **Automation Testing** — script se automate (approach, type nahi)

### Q2: Automation testing aur unit testing mein difference?

**A:** 
- **Unit testing** ek *type* hai — kya test karna hai
- **Automation testing** ek *approach* hai — kaise test karna hai (script se)
- Unit tests bhi automated ho sakte hain (Vitest se) — toh unit testing automation ka subset hai

### Q3: Test Pyramid kya hai?

**A:** Testing ka structure — neeche zyada unit tests, upar kam integration/E2E:
```
    E2E (kam, slow)
   Integration (medium)
  Unit (zyada, fast)
```
**Kyun:** Unit tests fast hain, ek fix se bahut break ho sakte hain — isliye zyada hone chahiye. E2E slow aur fragile hote hain — isliye kam.

### Q4: JUnit, Jest, Vitest — kya difference hai?

**A:** Sab test frameworks hain alag languages ke liye:
- **JUnit** → Java
- **Jest** → JavaScript (Facebook, purana)
- **Vitest** → JavaScript/TypeScript (modern, Vite-based, ESM native)

**Mera project:** Vitest use kiya kyunki ESM support aur speed — Jest se 3-5x fast.

### Q5: TDD (Test-Driven Development) kya hai?

**A:** Pehle test likho (jo fail hoga) → phir code likho jo pass kare → phir refactor. Maine is approach ko strictly follow nahi kiya — pehle code tha, phir tests. Interview mein honestly bol sakte ho "test-after approach use kiya".

---

## 🔧 PART 2: Backend Testing (Technical Questions)

### Q6: Apne project mein testing kaise setup kiya?

**A:** 
- **Vitest** as test runner (ESM support)
- **Supertest** for HTTP requests — real Express app pe bina server start
- **MongoMemoryServer** — in-memory MongoDB, real DB touch nahi
- **`tests/setup.js`** — beforeAll/afterEach/afterAll lifecycle: DB start, cleanup, stop

### Q7: Test isolation kya hai? Kyun zaroori hai?

**A:** Har test ko clean state milna chahiye — test A ka data test B ko affect nahi karna chahiye. Maine `afterEach` mein saare collections `deleteMany({})` kiya. Bina iske tests order-dependent hote aur flaky fail hote.

### Q8: Mocking kya hai? Kab use kiya?

**A:** External service ki jagah fake response dena — real API call nahi:
- **sendMail** mock kiya — real email nahi jayega
- **Cloudinary** mock kiya — file upload test bina real upload ke
- **GEMINI_API_KEY** unset kiya — chatbot error handling test

### Q9: Supertest kaise kaam karta hai?

**A:** Express app ko directly function ki tarah call karta hai — real HTTP server nahi chahiye:
```js
const res = await request(app).post("/api/auth/signup").send({...});
// app = Express instance — Supertest internally server start karta hai ephemeral port pe
```

### Q10: Integration test vs Unit test — real example do.

**A:** 
- **Unit:** `userSlice` reducer — `setUserData` action se state change verify (koi API call nahi)
- **Integration:** `POST /api/auth/signup` — full flow: request → controller → MongoDB → response verify

---

## 🔐 PART 3: Security Testing (Most Important for Interviews)

### Q11: Apne project mein kaunse security vulnerabilities test kiye?

**A:** 4 real bugs mile aur fix kiye:

1. **Payment Replay Attack** — same `razorpay_payment_id` do courses pe use ho sakta tha → fix: paymentId uniqueness check
2. **Review Without Enrollment** — non-enrolled user fake review kar sakta tha → fix: enrollment gate
3. **Progress Spoofing** — `currentPosition: 999999` se fake 100% → free certificate → fix: duration validation
4. **Session Fixation** — JWT mein sessionId nahi tha, single-device login enforce nahi hota → fix: sessionId claim + compare

### Q12: Payment verification mein kya check karte ho?

**A:** Razorpay HMAC-SHA256 signature:
```js
const generatedSignature = crypto
  .createHmac("sha256", RAZORPAY_KEY_SECRET)
  .update(orderId + "|" + paymentId)
  .digest("hex");
// Compare with client-provided signature → match = legit, mismatch = forged
```

### Q13: Role escalation attack kya hai?

**A:** User apna role badhane ki koshish kare — e.g., signup payload mein `role:"admin"` inject kare. Maine test kiya: signup `role:"admin"` → 400 reject. Admin routes `isRole("admin")` middleware se protected — student token → 403.

### Q14: Session management kaise test kiya?

**A:** 
- Login → `currentSessionId` generate hota hai
- JWT mein `sessionId` claim add kiya
- `isAuth.js` mein check: token ka sessionId vs DB ka currentSessionId — mismatch → 401
- Test: login twice → old token 401, new token 200

---

## 🎭 PART 4: Frontend Testing

### Q15: React component test kaise likhte ho?

**A:** React Testing Library (RTL) se:
```js
import { render, screen } from "@testing-library/react";
render(<CourseCard course={mockCourse} />);
expect(screen.getByText("React Course")).toBeInTheDocument();
```
**Principle:** User ki tarah query karo — text, role, label se — na ki implementation details (className, etc.)

### Q16: Redux slice test kaise kiya?

**A:** Do tareeke:
1. **Reducers directly:** `reducer(state, action)` → new state verify
2. **Thunk fulfilled actions:** `{type: fetchX.fulfilled.type, payload}` manually dispatch — real API call nahi

### Q17: jsdom kya hai?

**A:** Fake browser environment for Node.js — `document`, `window`, `localStorage` available. React components render karne ke liye chahiye.

---

## ⚡ PART 5: Advanced/Special Testing

### Q18: Socket.io test kaise kiya?

**A:** Real socket connection:
```js
server = http.createServer();
const io = initializeSocketServer(server);
client = ioc(`http://localhost:${port}`);  // socket.io-client
client.emit("join", "user_123");
emitNotification("user_123", notif);  // verify client receives
```
Room isolation bhi test ki — `user_999` ko emit kiya, `user_123` client ko nahi mila.

### Q19: File upload test kaise kiya?

**A:** Supertest `.attach()` se real file buffer bheja:
```js
.attach("photo", pngBuffer, { filename: "avatar.png", contentType: "image/png" })
```
Cloudinary mock kiya taaki real upload na ho. `.exe` file attach ki → reject verify.

### Q20: FFmpeg/video processing test?

**A:** `convertToHLS` ko corrupted file di → promise reject verify. Missing file → error. Real video processing nahi (slow hota), sirf error handling.

---

## 📊 PART 6: Testing Metrics & Best Practices

### Q21: Test coverage kya hai?

**A:** Kitna code test se cover hua — line/branch/function %. 100% coverage ka matlab nahi ki bug-free hai — sirf code execute hua. Maine coverage report nahi liya abhi, par 137 backend + 18 frontend + 3 E2E tests hain.

### Q22: Flaky tests kya hote hain?

**A:** Tests jo kabhi pass kabhi fail — non-deterministic. Causes: timing issues, shared state, external dependencies, race conditions. Maine `afterEach` cleanup se isolation maintain kiya — flaky kam.

### Q23: CI/CD mein testing ka fayda?

**A:** Har `git push` pe auto tests — agar fail → red cross on GitHub → developer ko turant pata. Maine `.github/workflows/test.yml` banaya — backend + frontend dono `npm test`.

### Q24: Test pyramid vs Test trophy?

**A:** 
- **Pyramid:** zyada unit, kam integration, sabse kam E2E (classic)
- **Trophy:** integration tests ko zyada importance (modern React/Node apps ke liye better)

Mera project **trophy ke closer** hai — backend integration tests zyada hain kyunki APIs + DB real flow test karte hain.

---

## 🎯 PART 7: Project-Specific Questions (Ye pakka poochhenge)

### Q25: "Batao apne project mein testing kya ki?"

**A:** 
"Maine SkillBridge-LMS (MERN stack) mein **137 backend tests + 18 frontend tests + 3 E2E tests** likhe — Vitest + Supertest + MongoMemoryServer se. Coverage: auth, OTP, payments (Razorpay HMAC), enrollment, progress, certificates, reviews, blog CMS, notifications, Socket.io, aur file uploads.

Testing ke dauraan **4 real security bugs** mile — payment replay attack, review without enrollment, progress spoofing, aur session fixation. Sab fix kiye aur regression tests likhe.

Setup: `vitest.config.js` + `tests/setup.js` with MongoMemoryServer for in-memory DB, `afterEach` cleanup for test isolation, aur external services (email, Cloudinary, Gemini) mocked.

CI: GitHub Actions workflow jo har push pe auto-run karta hai."

### Q26: "Kaunse tools use kiye testing ke liye?"

**A:** 
- **Vitest** — test runner (ESM native, fast)
- **Supertest** — HTTP testing
- **MongoMemoryServer** — in-memory MongoDB
- **React Testing Library** — component tests
- **jsdom** — browser environment for frontend
- **Playwright** — E2E testing
- **socket.io-client** — realtime testing
- **Postman** — manual API testing

### Q27: "Test fail ho toh kya karte ho?"

**A:** 
1. Error message padho — kya expect tha vs kya mila
2. Console logs check karo — controller mein `console.log` hain
3. DB state verify karo — test data sahi bana?
4. Edge case socho — timing? race condition?
5. Agar bug hai → fix karo + regression test likho
6. Agar test galat hai → test fix karo

### Q28: "Kab testing skip kar sakte ho?"

**A:** Kabhi mat skip karo production code ka. Sirf prototype/throwaway code ke liye. Testing = code ki quality guarantee — bina tests ke refactoring dangerous hai.

### Q29: "Unit test aur integration test mein se kya zyada important hai?"

**A:** Dono important — unit tests fast feedback dete hain, integration tests real bugs pakadte hain (jaise mere 4 security bugs). Ideal ratio: 70% unit, 20% integration, 10% E2E. Mera project integration-heavy hai kyunki backend APIs hain.

### Q30: "Mocking ke drawbacks?"

**A:** 
- Mock overuse → false confidence (mock galat ho sakta hai)
- Real integration test nahi hota — actual service se mismatch possible
- Maintainance burden — mock update karna padta hai

**Balance:** External services (email, payment gateway) mock karo, core business logic real test karo.

---

## 💡 PART 8: Quick Revision Card

```
TESTING TYPES: Unit | Integration | E2E | Manual | Automation(approach)

TOOLS: Vitest | Supertest | MongoMemoryServer | RTL | jsdom | Playwright | socket.io-client

SETUP: vitest.config.js → setup.js (DB start/cleanup) → test files → npm test

PATTERNS: describe/it/expect | beforeEach setup | afterEach cleanup | vi.mock | .attach() | HMAC sign

BUGS FOUND: Payment replay | Review w/o enrollment | Progress spoofing | Session fixation

COUNTS: 137 backend + 18 frontend + 3 E2E = 158 tests total
```

---

## 🎤 Interview Tips

1. **Numbers yaad rakho:** 137 + 18 + 3 = 158 tests, 16 backend files, 4 bugs found
2. **Real examples do:** "Payment replay attack test kiya — same payment_id do courses pe"
3. **Honest rakho:** "TDD strictly follow nahi kiya, test-after approach tha"
4. **Why questions ka answer ready rakho:** "Vitest kyun?" → "ESM support, Vite-based, fast"
5. **Show code:** Simple test example dikha sakte ho — `expect(res.status).toBe(200)`

Good luck bhai! 🚀
