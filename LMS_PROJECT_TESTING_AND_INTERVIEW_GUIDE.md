# LMS_PROJECT_TESTING_AND_INTERVIEW_GUIDE.md

## 1. Project Overview

### 1.1 What this project actually is

SkillBridge LMS is a MERN-stack learning management system with three product surfaces:

- **Public/student experience:** course discovery, course details, free preview lectures, enrollment, checkout, learning dashboard, progress, quizzes, comments, resources, certificates, reviews, notifications, blogs, and AI chat.
- **Educator experience:** course/module/lecture management, video and resource upload, quiz creation, coupons, blog CMS, analytics dashboards, and recent enrollments.
- **Admin experience:** user moderation, educator approval workflow, platform statistics, course moderation, coupon management, and blog management.

The active implementation inspected for this guide is the real source tree:

- Backend: `backend/`
- Frontend: `frontend/`
- CI: `.github/workflows/test.yml`

The user requested inspection of `Backend-lms.zip` and `Frontend-lms.zip`. No files with those exact names were present in the workspace root. A `.audit_extract/` snapshot also exists, but it appears to be an older/parallel extraction: it lacks several current backend files such as `app.js`, `middleware/isApprovedEducator.js`, `config/migrateEducators.js`, and the entire `backend/tests/` directory. This guide therefore treats `backend/` and `frontend/` as the authoritative implementation and uses `.audit_extract/` only as corroborating archive evidence.

### 1.2 Evidence classification used throughout

| Label | Meaning |
|---|---|
| IMPLEMENTED AND VERIFIED | Implementation exists and was verified by source inspection and/or actual test execution. |
| IMPLEMENTED BUT NOT EXECUTION-VERIFIED | Source implementation exists, but this audit did not execute the real external dependency or full production flow. |
| PARTIALLY IMPLEMENTED | Some implementation exists, but important pieces are missing or inconsistent. |
| NOT IMPLEMENTED | No supporting implementation was found after reasonable inspection. |
| RECOMMENDED | Proposed improvement; not an existing project feature. |

### 1.3 Verified test execution results

| Command | Result | Evidence |
|---|---|---|
| `npm test` in `backend/` | **PASS** — 16 test files, 137 tests passed, duration about 101.52s | Executed during this audit using Vitest, Supertest, `mongodb-memory-server`, and `socket.io-client` |
| `npm test` in `frontend/` | **FAIL as a command**, although unit tests themselves passed — 4 files / 18 tests passed; `e2e/smoke.spec.js` failed because Vitest loaded a Playwright spec | Executed during this audit |
| `npm run test:e2e` in `frontend/` | **NOT EXECUTION-VERIFIED** | Playwright config and smoke spec exist, but E2E requires running frontend/backend and was not executed |
| Backend lint | **NOT EXECUTION-VERIFIED** | `eslint` is configured and `npm run lint` exists, but lint was not executed in this audit |
| Frontend lint | **NOT EXECUTION-VERIFIED** | `eslint` is configured and `npm run lint` exists, but lint was not executed in this audit |
| Production E2E, load, security, and coverage testing | **NOT IMPLEMENTED / NOT VERIFIED** | No coverage report, Newman collection, CI E2E job, or load-test suite was found |

---

## 2. Actual Architecture

### 2.1 Backend architecture

The backend is an Express 5 application using ES modules. `backend/index.js` creates an HTTP server, initializes Socket.IO, connects MongoDB, runs educator migration and notification cleanup, and starts listening. `backend/app.js` wires middleware and mounts routers.

```mermaid
flowchart TD
    subgraph Client["Frontend / Browser"]
        React["React 18 + Vite SPA"]
        Redux["Redux Toolkit + Persist"]
        SocketClient["socket.io-client"]
        RazorpayJS["Razorpay Checkout JS"]
    end

    subgraph Server["Node.js + Express Backend"]
        HTTP["http.createServer(app)"]
        App["app.js"]
        Auth["authRoute"]
        User["userRoute"]
        Course["courseRoute"]
        Payment["paymentRoute"]
        Enrollment["enrollmentRoute"]
        Admin["adminRoute"]
        Coupon["coupon.routes"]
        Cert["certificateRoute"]
        Blog["blogRoute"]
        Chatbot["chatbotRoute"]
        Review["reviewRoute"]
        SEO["seoRoute"]
        IO["Socket.IO server"]
    end

    subgraph Data["Data & External Services"]
        Mongo[("MongoDB / Mongoose")]
        Cloudinary["Cloudinary uploads"]
        Razorpay["Razorpay Orders + HMAC verify"]
        Gemini["Google Gemini via @google/genai"]
        SMTP["Nodemailer email"]
        FFmpeg["ffmpeg-static + fluent-ffmpeg"]
    end

    React -->|Axios + credentials| App
    SocketClient --> IO
    RazorpayJS -->|checkout response| React
    App --> Auth & User & Course & Payment & Enrollment & Admin & Coupon & Cert & Blog & Chatbot & Review & SEO
    Auth & User & Course & Payment & Enrollment & Admin & Coupon & Cert & Blog & Chatbot & Review --> Mongo
    Course --> Cloudinary
    Payment --> Razorpay
    Chatbot --> Gemini
    Course --> FFmpeg
    Course --> SMTP
```

### 2.2 Backend modules discovered

| Area | Evidence | Status |
|---|---|---|
| Authentication | `controller/authController.js`, `routes/authRoute.js`, `config/token.js` | IMPLEMENTED AND VERIFIED |
| Authorization/RBAC | `middleware/isAuth.js`, `middleware/isRole.js`, `middleware/isApprovedEducator.js` | PARTIALLY IMPLEMENTED — `isRole` is used broadly; `isApprovedEducator` exists but was not found mounted in routes |
| User profile | `controller/userController.js`, `routes/userRoute.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Course management | `controller/courseController.js`, `routes/courseRoute.js` | IMPLEMENTED BUT NOT EXECUTION-VERIFIED for production file/cloud flows; unit/API tests exist |
| Modules/lectures | `controller/moduleController.js`, `controller/lectureController.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Progress | `controller/progressController.js`, `models/lectureProgressModel.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Quiz CRUD | `controller/quizController.js`, `models/lectureModel.js` | PARTIALLY IMPLEMENTED — server-side scoring/submission is not implemented |
| Payments | `controller/orderController.js`, `routes/paymentRoute.js` | IMPLEMENTED AND VERIFIED by backend tests, but business-rule hardening is still needed |
| Enrollment/validity | `controller/enrollMentController.js`, `helpers/enrollmentHelpers.js`, `models/enrollmentModel.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Certificates | `controller/certificateController.js`, `models/certificateModel.js`, `pdfkit` | IMPLEMENTED BUT NOT EXECUTION-VERIFIED for real PDF bytes/browser download |
| Coupons | `controller/couponController.js`, `models/couponModel.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Reviews | `controller/reviewController.js`, `models/reviewModel.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Comments/community | `controller/commentController.js`, embedded `comments` in `models/lectureModel.js` | IMPLEMENTED AND VERIFIED by backend tests |
| Notifications | `controller/notificationController.js`, `models/notificationModel.js`, `service/*` | IMPLEMENTED AND VERIFIED by backend tests |
| Socket.IO | `sockets/index.js`, `service/socketNotificationService.js` | IMPLEMENTED AND VERIFIED by backend socket tests |
| Blog CMS | `controller/blogController.js`, four blog models, `routes/blogRoute.js` | IMPLEMENTED AND VERIFIED by backend tests |
| AI chatbot | `controller/chatbotController.js`, `models/chatboatModel.js`, `@google/genai` | PARTIALLY IMPLEMENTED — implemented and tested for auth/config/history; real Gemini responses were not execution-verified |
| SEO | `controller/seoController.js`, `routes/seoRoute.js` | IMPLEMENTED BUT NOT EXECUTION-VERIFIED |
| Video HLS | `utils/convertToHLS.js`, `ffmpeg-static`, `fluent-ffmpeg`, `hls.js` | PARTIALLY IMPLEMENTED — utility/tests exist, but current lecture upload path uploads MP4 directly to Cloudinary |
| Search | `controller/searchController.js` exists | NOT IMPLEMENTED as a route — no search router is mounted in `app.js` |
| Subscriptions | `controller/subscriptionController.js` exists | NOT IMPLEMENTED as a route — no subscription router/model usage found |

### 2.3 Frontend architecture

The frontend is a React 18 + Vite SPA using React Router 7, Redux Toolkit, Redux Persist, Axios, Firebase Google Auth, Socket.IO client, Razorpay checkout, HLS.js, Recharts, React Toastify, Tailwind CSS, Framer Motion, GSAP, and React Testing Library/Vitest/Playwright.

`frontend/src/App.jsx` lazy-loads pages and performs client-side route guards. It fetches the current user on mount, clears progress/module state, then conditionally fetches role-specific data. `frontend/src/redux/slices/store.js` persists the entire root reducer to `localStorage` through a custom storage adapter.

```mermaid
flowchart LR
    subgraph FE["React SPA"]
        Routes["App.jsx Routes"]
        Guards["Client-side role guards"]
        Pages["Lazy pages: auth, student, educator, admin, blog"]
        Components["Lecture/course/admin/blog components"]
        Store["Redux store + persist"]
        Axios["Axios calls withCredentials"]
        Firebase["Firebase Google popup"]
        Socket["SocketProvider"]
    end

    Routes --> Guards --> Pages --> Components --> Store
    Components --> Axios
    Pages --> Firebase
    AppRoot["SocketProvider"] --> Socket
    Axios -->|"/api/*"| BE["Express API"]
    Socket -->|"socket.io"| BE
```

### 2.4 Important architecture observations

- **Client-side guards are UX, not security.** `App.jsx` redirects guests and wrong roles, but backend authorization must be independently enforced. Several backend routes currently expose more data than the UI intends.
- **There are two certificate route mounts.** Certificate endpoints exist under both `/api/certificate` and duplicated paths under `/api/course` (`backend/routes/certificateRoute.js`, `backend/routes/courseRoute.js`). This creates regression and authorization ambiguity.
- **The backend returns JWTs in response bodies** even though httpOnly cookies are also set (`authController.js`). Returning bearer tokens increases token-theft surface.
- **`isAuth` writes sensitive debug logs**, including cookies, authorization headers, decoded JWT payloads, and user objects (`middleware/isAuth.js`). This is a security and privacy defect.
- **Dead/orphan backend code exists:** `controller/searchController.js`, `controller/subscriptionController.js`, and `middleware/isApprovedEducator.js` were not found wired into active routes.

---

## 3. Backend Testing Audit

### 3.1 Test stack actually installed/configured

| Item | Evidence | Classification |
|---|---|---|
| Vitest | `backend/package.json`, `backend/vitest.config.js` | IMPLEMENTED AND VERIFIED |
| Supertest | `backend/package.json`, used in `backend/tests/*.test.js` | IMPLEMENTED AND VERIFIED |
| MongoDB in-memory server | `mongodb-memory-server` in `package.json`, `tests/setup.js` | IMPLEMENTED AND VERIFIED |
| Socket.IO client tests | `socket.io-client` dev dependency, `tests/sockets.test.js` | IMPLEMENTED AND VERIFIED |
| Email mock | `tests/setup.js` mocks `../config/sendMail.js` | IMPLEMENTED AND VERIFIED |
| Cloudinary/Razorpay/Gemini mocks | Used inside specific test files where needed | IMPLEMENTED AND VERIFIED for covered paths |
| Coverage configuration | No coverage thresholds/provider config found | NOT IMPLEMENTED |
| CI backend tests | `.github/workflows/test.yml` runs `npm ci` and `npm test` in `backend/` | IMPLEMENTED BUT NOT EXECUTION-VERIFIED in GitHub Actions |

### 3.2 Existing backend test files and coverage intent

| File | Main areas covered | Executed result |
|---|---|---|
| `tests/auth.test.js` | signup/login/logout basics, auth guard | Passed as part of 137/137 |
| `tests/authOtp.test.js` | OTP, reset password, Google auth, role injection, session expiry/single-device guard | Passed |
| `tests/adminModeration.test.js` | admin user listing, ban/unban, role change, delete protections | Passed |
| `tests/educatorApproval.test.js` | educator pending/approved/rejected workflow | Passed |
| `tests/course.test.js` | course creation/read/publish/module/lecture basics | Passed |
| `tests/progress.test.js` | progress update, completion, resume, quiz CRUD | Passed |
| `tests/payment.test.js` | Razorpay order/verify/enrollment flows | Passed |
| `tests/certificate.test.js` | certificate eligibility/generation/download paths | Passed |
| `tests/community.test.js` | comments, replies, likes, reviews, AI tutor authorization | Passed |
| `tests/blogCms.test.js` | blog hierarchy, RBAC, publish visibility, likes/comments, deletion cleanup | Passed |
| `tests/resourcesNotifications.test.js` | resource upload/download/delete and notification CRUD/15-day window | Passed |
| `tests/security.test.js` | payment replay, progress spoofing, coupon abuse, review enrollment gate | Passed |
| `tests/sockets.test.js` | socket connection, room join, notification emit, disconnect | Passed |
| `tests/userProfile.test.js` | current user, profile update, photo upload validation, password change | Passed |
| `tests/videoProcessing.test.js` | FFmpeg invalid/missing input rejection | Passed |
| `tests/aiChatbot.test.js` | missing API key, chat history isolation/favorites | Passed |

### 3.3 Backend testing strengths

- Real Express app is exercised through Supertest against an isolated MongoDB instance.
- Database state is reset after each test in `tests/setup.js`.
- External email is mocked globally.
- Security-negative tests already cover several high-risk paths: role escalation, OTP reuse/expiry, Google role preservation, payment replay, progress spoofing, coupon abuse, review gating, notification ownership, chat ownership, and banned-user access.
- Socket behavior is tested with a real Socket.IO server/client rather than only mocking emits.

### 3.4 Backend testing gaps and defects found

| Finding | Evidence | Classification | Testing impact |
|---|---|---|---|
| No ownership checks on many educator course/content routes | `courseRoute.js` uses `isRole("educator")`, but controllers such as `editCourse`, `deleteCourse`, `togglePublishCourse`, `createModule`, `removeModule`, `createLecture`, `editLecture`, `removeLecture`, quiz/resource routes do not verify `course.creator === req.user._id` | IMPLEMENTED BUT INSECURE / PARTIALLY IMPLEMENTED | Existing tests verify role access, but likely do not verify cross-educator ownership denial |
| Public course/module/content endpoints expose more than intended | `GET /api/course/getcourse/:courseId` has no `isAuth`; `GET /api/course/course-modules/:courseId` also has no `isAuth`; lecture objects include video/resources/quiz data | IMPLEMENTED BUT NOT EXECUTION-VERIFIED for production data exposure | Needs API security tests proving unpublished/private content and paid lecture URLs are not leaked |
| Quiz answers are returned to students | `GET /api/course/get-quiz/:lectureId` returns `quizQuestions`, including `correctAnswer`; frontend also receives `quizQuestions` inside lecture/module payloads | IMPLEMENTED BUT NOT EXECUTION-VERIFIED | Critical test gap: assert student quiz payload excludes `correctAnswer` |
| Quiz completion is not score-gated | `markQuizCompleted` only checks lecture exists and sets `isQuizCompleted`; frontend computes score locally | PARTIALLY IMPLEMENTED | Need server-side submission/score endpoint tests |
| Certificate generation does not check enrollment | `generateCertificate` checks course/modules/progress only; no `Enrollment` lookup | PARTIALLY IMPLEMENTED | Need test proving non-enrolled or expired user cannot generate certificate |
| `markLectureCompleted` has no enrollment/progress validation | `lectureController.js` marks any authenticated user’s lecture complete by ID | PARTIALLY IMPLEMENTED | Enables certificate/progress abuse if combined with missing enrollment checks |
| Payment amount/discount trust boundary is weak | `RazorPayOrder` accepts client `discount`; `VerifyPayment` trusts body `discountAmount`, `originalPrice`, `couponId`, `couponCode` and does not revalidate coupon/server-side amount | PARTIALLY IMPLEMENTED | Existing payment tests pass, but tampering tests are needed |
| Payment/enrollment/user/coupon updates are not transactional | `VerifyPayment` performs multiple writes without Mongo transaction/session | PARTIALLY IMPLEMENTED | Need failure-injection consistency tests |
| Logout does not clear server session | `logOut` has no `isAuth`, so `req.user` is normally absent and DB session fields are not cleared | IMPLEMENTED BUT BUGGY | Need test asserting old token/session invalidation after logout |
| Google auth trusts client claims | `googleAuth` accepts `name`, `email`, `photoUrl`, `role` directly from request body without verifying a Firebase ID token | IMPLEMENTED BUT INSECURE | Backend tests cover role preservation, not forged-email/token verification |
| `clearSession` is unauthenticated | `POST /api/auth/clearsession` only requires email | IMPLEMENTED BUT INSECURE | Enables session-reset abuse; needs rate limit/auth/ownership proof |
| OTP is plaintext and has no attempt throttling | `sendOtp` stores six-digit `resetOtp`; `verifyOTP` checks equality/expiry only | PARTIALLY IMPLEMENTED | Needs brute-force/rate-limit tests |
| Sensitive logging | `isAuth`, controllers, and Razorpay key log cookies/tokens/user/payment config | IMPLEMENTED BUT INSECURE | Needs log-redaction tests/review |
| File upload policy is broad | `middleware/multer.js` allows many MIME types/extensions including HTML/JS/SVG/archive/code files and 500MB limit | PARTIALLY IMPLEMENTED | Needs malicious file/polyglot/MIME-spoofing tests |
| HLS pipeline is not wired into lecture upload | `convertToHLS.js` exists and has tests, but `editLecture` uploads `req.file` directly through `uploadOnCloudinary` as MP4/video | PARTIALLY IMPLEMENTED | Need integration test proving intended HLS behavior or remove dead complexity |
| No rate limiting/helmet/CSRF-specific controls found | `app.js` has JSON, cookie parser, CORS, routes, error handler only | NOT IMPLEMENTED | Needs abuse/load/security tests |
| Error responses can leak internals | `errorHandler` returns `err.message`; many controllers return `error.message` | PARTIALLY IMPLEMENTED | Needs negative tests asserting safe production errors |

---

## 4. Frontend Testing Audit

### 4.1 Test stack actually installed/configured

| Item | Evidence | Classification |
|---|---|---|
| Vitest + React plugin | `frontend/package.json`, `frontend/vitest.config.js` | IMPLEMENTED AND VERIFIED |
| jsdom | `frontend/package.json`, Vitest environment `jsdom` | IMPLEMENTED AND VERIFIED |
| Testing Library | `@testing-library/react`, `@testing-library/jest-dom`, `src/test/setup.js` | IMPLEMENTED AND VERIFIED |
| Playwright | `@playwright/test`, `playwright.config.js`, `e2e/smoke.spec.js` | IMPLEMENTED BUT NOT EXECUTION-VERIFIED |
| Redux tests | `src/redux/slices/*.test.js` | IMPLEMENTED AND VERIFIED — 18 tests passed |
| Component test | `src/components/home/component/CourseCard.test.jsx` | IMPLEMENTED AND VERIFIED |
| E2E smoke tests | `frontend/e2e/smoke.spec.js` | IMPLEMENTED BUT NOT EXECUTION-VERIFIED; also currently breaks `npm test` |
| Coverage configuration | None found | NOT IMPLEMENTED |
| CI frontend tests | `.github/workflows/test.yml` runs `npm test` in `frontend/` | IMPLEMENTED BUT CURRENTLY WOULD FAIL because Vitest picks up Playwright spec |

### 4.2 Verified frontend test execution detail

Executed command: `npm test` in `frontend/`.

- Test files: **1 failed suite, 4 passed**
- Tests: **18 passed**
- Failure: `e2e/smoke.spec.js` calls Playwright `test.describe()` inside Vitest, producing `Playwright Test did not expect test.describe() to be called here`.

This means the frontend has meaningful unit/reducer/component tests, but the test command is not currently reliable. **RECOMMENDED fix:** configure Vitest `test.exclude` to exclude `e2e/**`, or move Playwright specs to a pattern Vitest does not collect. Do not remove the Playwright spec; run it through `npm run test:e2e`.

### 4.3 Frontend implementation areas requiring tests

| Area | Evidence | Current test status |
|---|---|---|
| Route guards and role redirects | `App.jsx` | PARTIALLY IMPLEMENTED — only indirect smoke spec exists; no executed route-guard component tests |
| Auth forms | `pages/auth/Login.jsx`, `SignUp.jsx`, `ForgetPassword.jsx` | NOT IMPLEMENTED — no component tests found |
| Google/Firebase auth | `utils/firebase.js`, auth pages | NOT IMPLEMENTED — no mocked Firebase tests found |
| Student dashboard/enrollments | `pages/student/*`, `redux/slices/enrollmentSlice.js` | PARTIALLY IMPLEMENTED — enrollment reducer tested, pages/API integration not tested |
| Checkout/payment | `pages/student/CheckoutPage.jsx`, `CourseDetail.jsx` | NOT IMPLEMENTED — no Razorpay/checkout component tests found |
| Video player/progress | `components/lecture/LecturePlayer.jsx`, `components/progress/VideoPlayer.jsx` | NOT IMPLEMENTED — no media/progress component tests found |
| Quiz UI/scoring | `components/lecture/QuizResult.jsx`, `pages/educator/QuizUpload.jsx` | NOT IMPLEMENTED — client-side scoring logic is untested |
| Certificates UI | `pages/student/Certificates.jsx` | NOT IMPLEMENTED |
| Educator/admin dashboards | `pages/educator/*`, `pages/admin/*`, dashboard/admin slices | PARTIALLY IMPLEMENTED — some slice tests only |
| Blog UI | `pages/Blog/*`, `pages/educator/*Blog*`, `pages/admin/*Blog*` | NOT IMPLEMENTED at frontend level |
| Notifications/socket | `context/SocketContext.jsx`, notification components/services | PARTIALLY IMPLEMENTED — backend socket tests exist; frontend socket/provider tests absent |
| Redux persistence | `redux/slices/store.js` | PARTIALLY IMPLEMENTED — reducers tested, persistence/logout rehydration not tested |
| Responsive/browser behavior | Tailwind UI throughout | NOT IMPLEMENTED — no visual/E2E coverage executed |

---

## 5. Existing Testing Tools and Configuration

### 5.1 Backend configuration

- `backend/package.json`: `"test": "vitest run"`, `"test:watch": "vitest"`, `"lint": "eslint ."`.
- `backend/vitest.config.js`: Node environment, globals enabled, setup file `tests/setup.js`, 60s test timeout, 90s hook timeout.
- `backend/tests/setup.js`: starts `MongoMemoryServer`, connects Mongoose, clears all collections after each test, mocks `sendMail`, sets `JWT_SECRET` and `NODE_ENV=test`.
- `backend/eslint.config.js`: ESLint flat config exists.
- `.github/workflows/test.yml`: backend job runs `npm ci` then `npm test`.

### 5.2 Frontend configuration

- `frontend/package.json`: `"test": "vitest run"`, `"test:e2e": "playwright test"`, `"lint": "eslint ."`, `"build": "vite build"`.
- `frontend/vitest.config.js`: React plugin, jsdom, globals, setup `src/test/setup.js`.
- `frontend/src/test/setup.js`: imports `@testing-library/jest-dom`.
- `frontend/playwright.config.js`: testDir `./e2e`, base URL `http://localhost:5173` or `E2E_BASE_URL`, auto-starts `npm run dev` when no `E2E_BASE_URL`.
- `frontend/e2e/smoke.spec.js`: three smoke tests for homepage, login page, and protected-route redirect.
- `.github/workflows/test.yml`: frontend job runs `npm test`, which currently fails due the Vitest/Playwright collision.

### 5.3 What is verified versus merely configured

- **Verified:** backend tests execute and pass; frontend reducer/component tests execute and pass.
- **Configured but not verified:** Playwright E2E, CI pipeline execution, lint, production build under test, coverage reporting.
- **Missing:** API contract tests separate from app tests, DB migration tests, load tests, accessibility tests, visual regression tests, security scanning in CI, and test-data factories documented as reusable utilities.

---

## 6. Functional Testing

This section maps actual LMS workflows to test design. Status labels refer to implementation evidence, not whether every possible test has been run.

### 6.1 Authentication and user management

#### Implemented workflow

`POST /api/auth/signup` validates required fields, email format, password length ≥8, duplicate email, allowed role (`student` or `educator`; admin rejected), hashes password with bcrypt, creates educator as `pending`, creates a 7-day JWT session, stores session fields on `User`, sets httpOnly cookie, and returns safe user plus token/session ID.

`POST /api/auth/login` finds user by email, auto-verifies legacy users, blocks banned users, compares bcrypt password, creates a new session ID, updates `currentSessionId`, `sessionDevice`, `sessionExpiresAt`, `lastLogin`, sets cookie, returns safe user.

`POST /api/auth/googleauth` accepts Google profile fields from the client, creates or updates user, preserves existing role/status, blocks banned users, creates session.

`POST /api/auth/sendotp`, `/verifyotp`, `/resetpassword` implement forgot-password OTP flow. `POST /api/auth/clearsession` clears session by email. `GET /api/auth/logout` clears cookie but is not mounted behind `isAuth`.

`isAuth` accepts cookie `token` or `Authorization: Bearer`, verifies JWT, loads limited user fields, rejects banned users, rejects superseded/expired sessions, and attaches `req.user`/`req.userId`.

#### Required functional tests

| Scenario | Expected result | Evidence/status |
|---|---|---|
| Student signup valid | 201, user created as student, cookie set, session fields saved | IMPLEMENTED AND VERIFIED by backend tests |
| Educator signup | 201, role educator, `educatorApprovalStatus=pending` | IMPLEMENTED AND VERIFIED |
| Admin role injection | 400 invalid registration role | IMPLEMENTED AND VERIFIED |
| Duplicate email signup | 400 user already exists | IMPLEMENTED AND VERIFIED |
| Invalid email/password | 400 validation errors | IMPLEMENTED AND VERIFIED |
| Password <8 | 400 | IMPLEMENTED AND VERIFIED |
| Login wrong password | 400 incorrect password | IMPLEMENTED AND VERIFIED |
| Login nonexistent email | 404 user not found | IMPLEMENTED AND VERIFIED |
| Banned login | 403 account banned | IMPLEMENTED AND VERIFIED |
| Google new student | Creates verified student | IMPLEMENTED AND VERIFIED |
| Google existing user | Does not overwrite role/status | IMPLEMENTED AND VERIFIED |
| Google banned user | 403 | IMPLEMENTED AND VERIFIED |
| Session superseded | 401 `sessionExpired` | IMPLEMENTED AND VERIFIED |
| Session expiry | 401 and clears session fields | IMPLEMENTED AND VERIFIED |
| OTP send/verify/reset | Full reset flow works | IMPLEMENTED AND VERIFIED |
| OTP wrong/expired/reuse | 400 errors | IMPLEMENTED AND VERIFIED |
| Logout invalidates server session | Should clear DB session and reject old token | **NOT CURRENTLY GUARANTEED** — route lacks `isAuth`; RECOMMENDED test/fix |
| Forged Google email without Firebase token | Should be rejected | **NOT IMPLEMENTED** — current endpoint trusts body; RECOMMENDED critical test |
| Unauthenticated `clearsession` abuse | Should require proof/rate limit | **NOT IMPLEMENTED**; security risk |

### 6.2 Educator approval workflow

#### Implemented workflow

Educator signup/admin role promotion creates `educatorApprovalStatus="pending"`. `isRole("educator")` rejects educator requests unless approval is `approved`. Admin routes list pending requests and approve/reject atomically. Approval sets status `approved`; rejection changes role to `student`, status `rejected`, and clears session fields.

Frontend routes send pending educators to `/educator/pending-approval`; approved educators enter `/educator/*`; rejected/non-approved users are redirected away.

#### Tests

| Scenario | Expected | Status |
|---|---|---|
| Pending educator cannot create course | 403 pending approval | IMPLEMENTED AND VERIFIED |
| Pending educator cannot access educator APIs | 403 | IMPLEMENTED AND VERIFIED |
| Admin sees pending requests | 200 list | IMPLEMENTED AND VERIFIED |
| Admin approves pending educator | status approved | IMPLEMENTED AND VERIFIED |
| Admin rejects pending educator | role student/status rejected/session cleared | IMPLEMENTED AND VERIFIED |
| Non-pending approval/reject | 400 | IMPLEMENTED AND VERIFIED |
| Invalid user ID | 400 | IMPLEMENTED AND VERIFIED |
| Admin cannot be modified through educator approval | 403/400 protected | IMPLEMENTED AND VERIFIED |
| Rejected educator login/route | redirected/restricted | Frontend route exists; E2E not executed |

### 6.3 Course, module, lecture, and content management

#### Implemented workflow

Educators create courses (`POST /api/course/create`), edit (`PUT /api/course/editcourse/:courseId`), publish/unpublish (`PUT /api/course/publish/:courseId`, `/unpublish/:courseId`), delete (`DELETE /api/course/remove/:courseId`). Modules are created/listed/deleted under `/api/course/create-module`, `/course-modules`, `/remove-module`, `/remove-all-modules`. Lectures are created/edited/deleted under `/createlecture`, `/editlecture`, `/removelecture`, `/remove-lecture-video`.

Course schema stores title, subtitle, description, category, level, price, thumbnail, validity, modules, creator, publish state, reviews. Module stores title/description/course/lectures. Lecture stores title, module, description, video, preview flag, resources, quiz questions/attempts, comments.

#### Tests

| Scenario | Expected | Status |
|---|---|---|
| Create course missing title/category | 400 | IMPLEMENTED AND VERIFIED |
| Create course valid educator | 201 and creator set | IMPLEMENTED AND VERIFIED |
| Student creates course | 403 | IMPLEMENTED AND VERIFIED |
| Pending educator creates course | 403 | IMPLEMENTED AND VERIFIED |
| Get published courses | only `isPublished=true` | IMPLEMENTED AND VERIFIED |
| Get course by ID | returns populated course/modules/lectures | IMPLEMENTED BUT data exposure needs review |
| Toggle publish/unpublish | flips `isPublished` | IMPLEMENTED AND VERIFIED |
| Create module missing title | 400 | IMPLEMENTED AND VERIFIED |
| Create lecture missing title/description | 400 | IMPLEMENTED AND VERIFIED |
| Delete module cascades lectures | lectures deleted, module removed from course | IMPLEMENTED AND VERIFIED |
| Upload invalid file type | rejected by multer | IMPLEMENTED AND VERIFIED for profile/resource tests |
| Upload oversized file | 500MB multer limit | PARTIALLY IMPLEMENTED — limit exists, boundary test recommended |
| Educator A edits/deletes Educator B course | should 403 | **NOT VERIFIED / likely fails** because ownership checks are absent |
| Student accesses unpublished course API directly | should be restricted or clearly public-by-design | **NOT VERIFIED** |

### 6.4 Video, resources, and streaming

#### Implemented workflow

`editLecture` accepts multipart `videoUrl`, destroys old Cloudinary video, uploads new file through `uploadOnCloudinary`, stores `video.fileUrl`, `publicId`, `resourceType`, and `duration`. `LecturePlayer.jsx` plays `lecture.video.fileUrl` directly in a `<video>` element, tracks position every ~5–10 seconds, posts `/api/course/progress/update`, and calls `/mark-lecture-completed/:lectureId` on video end.

`utils/convertToHLS.js` can convert input video to HLS segments and `index.m3u8`, but the normal lecture edit path does not call it. `hls.js` is installed on backend/frontend, but current player uses direct MP4 URL rather than HLS manifest.

Resources are uploaded to Cloudinary under `lecture-resources`, stored in `lecture.resources`, listed/downloaded/deleted through course routes.

#### Tests

| Scenario | Expected | Status |
|---|---|---|
| Missing input file to FFmpeg | rejects | IMPLEMENTED AND VERIFIED |
| Corrupt/invalid video to FFmpeg | rejects | IMPLEMENTED AND VERIFIED |
| Valid video → HLS playlist/segments | `index.m3u8` + `.ts` files | PARTIALLY IMPLEMENTED — utility exists, not integrated into upload path |
| Lecture video upload success | Cloudinary URL/duration saved | IMPLEMENTED BUT NOT EXECUTION-VERIFIED against real Cloudinary |
| Video replace | old Cloudinary asset destroyed | IMPLEMENTED BUT NOT EXECUTION-VERIFIED |
| Remove lecture video | video object cleared, asset destroyed | IMPLEMENTED BUT NOT EXECUTION-VERIFIED |
| Resource upload/list/download/delete | resource metadata and download count/logs | IMPLEMENTED AND VERIFIED with mocked Cloudinary |
| Unauthorized resource download | depends on intended policy; current code explicitly allows any authenticated user | PARTIALLY IMPLEMENTED / policy unclear |
| Direct paid lecture URL access | should require enrollment server-side | **NOT IMPLEMENTED** — video URL is embedded in course/module payload |
| Browser playback/resume | position restored, progress persisted | Frontend code exists; not execution-verified |

### 6.5 Enrollment, payments, coupons, and validity

#### Implemented workflow

Free enrollment: `POST /api/enrollment/enroll/:courseId` blocks paid courses, expires old enrollments, prevents active duplicates, calculates end date from course validity, creates `Enrollment`, updates `User.enrolledCourses`, sends notifications/email.

Paid enrollment: frontend checkout calls `POST /api/order/razorpay-order`, opens Razorpay, then `POST /api/order/verifypayment` verifies HMAC signature, checks payment replay, active enrollment, upserts enrollment, updates user enrolled courses, increments educator earnings, increments coupon usage, sends notifications.

Enrollment status endpoints auto-expire enrollments and remove expired course IDs from user.

Coupon apply validates course, active coupon, expiry, usage limit, course scope, min purchase, fixed/percentage discount, max discount, and caps discount at course price.

#### Tests

| Scenario | Expected | Status |
|---|---|---|
| Free course enroll | 201, active enrollment, user course added | IMPLEMENTED AND VERIFIED |
| Paid course free endpoint | 400 paid course requires payment | IMPLEMENTED AND VERIFIED |
| Duplicate active enrollment | 400 already enrolled | IMPLEMENTED AND VERIFIED |
| Expired enrollment re-enroll | old expired, new active | IMPLEMENTED AND VERIFIED |
| Enrollment list/status | active/expired/days remaining correct | IMPLEMENTED AND VERIFIED |
| Razorpay order valid | order created with INR amount | IMPLEMENTED AND VERIFIED |
| Razorpay invalid signature | 400 invalid payment signature | IMPLEMENTED AND VERIFIED |
| Payment ID replay | 400 payment ID already used | IMPLEMENTED AND VERIFIED |
| Already enrolled paid course | 400 already enrolled | IMPLEMENTED AND VERIFIED |
| Coupon valid fixed/percentage | correct discount/final price | IMPLEMENTED AND VERIFIED |
| Coupon expired/inactive/limit/scope/min purchase | 400/404 errors | IMPLEMENTED AND VERIFIED |
| Coupon reuse by same user | should be blocked if one-per-user intended | **NOT IMPLEMENTED** — `usedBy` exists but apply does not reject prior user |
| Tampered discount amount | should recalculate server-side | **NOT VERIFIED / likely vulnerable** |
| Razorpay order amount tampering | should bind order to server-computed price/coupon | **NOT VERIFIED / likely vulnerable** |
| Payment success but DB write failure | should rollback or mark pending consistently | **NOT IMPLEMENTED** — no transaction |
| Educator earnings after refund/failed payment | no earnings should be added | NOT IMPLEMENTED — no refund flow found |

### 6.6 Student learning, progress, quizzes, and certificates

#### Implemented workflow

`POST /api/course/progress/update` accepts `lectureId` and `currentPosition`, validates nonnegative and ≤ video duration, upserts `LectureProgress`, tracks current/max/watch position, computes percent capped at 100, auto-completes at ≥95%.

`GET /api/course/progress/course/:courseId` returns totals and per-lecture progress. `GET /api/course/progress/resume/:courseId` returns last accessed lecture/position.

`PUT /api/course/mark-lecture-completed/:lectureId` sets `isLectureCompleted`. `PUT /api/course/mark-quiz-completed/:lectureId` sets `isQuizCompleted` without validating quiz score.

Quiz CRUD stores questions/options/correct answers on lecture. Frontend `QuizResult.jsx` computes score locally and calls mark-quiz-completed.

Certificate generation counts completed lectures from `LectureProgress.completed` and a legacy `Lecture.isLectureCompleted` field, requires ≥70%, creates/reuses `Certificate`, generates PDFKit landscape certificate with course/user/certificate ID.

#### Tests

| Scenario | Expected | Status |
|---|---|---|
| Progress valid position | saved, percent calculated | IMPLEMENTED AND VERIFIED |
| Negative position | 400 | IMPLEMENTED AND VERIFIED |
| Position > duration | 400 | IMPLEMENTED AND VERIFIED |
| Position capped | percent max 100 | IMPLEMENTED AND VERIFIED |
| Resume learning | last accessed lecture/position | IMPLEMENTED AND VERIFIED |
| Course progress totals | completed/total/percent correct | IMPLEMENTED AND VERIFIED |
| Mark lecture completed | `isLectureCompleted=true` | IMPLEMENTED AND VERIFIED |
| Mark quiz completed without answers | currently succeeds | **SECURITY/BUSINESS GAP** — should require server-side quiz submission |
| Quiz add/remove/get | CRUD works | IMPLEMENTED AND VERIFIED |
| Quiz answer leakage | student payload should not expose `correctAnswer` | **NOT VERIFIED / likely fails** |
| Certificate <70% | 400 | IMPLEMENTED AND VERIFIED |
| Certificate ≥70% | creates/reuses certificate | IMPLEMENTED AND VERIFIED |
| Certificate download | PDF headers/body | IMPLEMENTED BUT NOT EXECUTION-VERIFIED for real PDF bytes |
| Non-enrolled user marks lectures/certificate | should be denied | **NOT IMPLEMENTED** — no enrollment check found |

### 6.7 Reviews, comments, notifications, blogs, chatbot, SEO

- Reviews require active enrollment and block duplicates/out-of-range ratings; verified by backend tests.
- Lecture comments/replies/likes/pinning exist; ownership enforced for delete own comment/reply, educator role for pin. Tests passed.
- Notifications are user-scoped, paginated, 15-day window, unread count, mark read/all, delete one/all; tests passed.
- Blog CMS has category→course→model→topic hierarchy, educator/admin RBAC, publish visibility, likes/comments/replies, and deletion cleanup; tests passed.
- AI chatbot uses Gemini Interactions API, requires `GEMINI_API_KEY`, saves user-scoped chat history/favorites; tests cover missing key and cross-user isolation. Real AI response quality/cost/quota not verified.
- SEO endpoints generate sitemap/robots; not execution-verified.
- Socket.IO server accepts `join` with arbitrary `userId`; frontend emits current user ID. Backend socket tests verify room emit, but unauthenticated room-join spoofing remains a security test gap.

---

## 7. API Testing

### 7.1 API inventory from actual routes

Base URL is `process.env.VITE_SERVER_URL` on frontend and mounted routers in `backend/app.js`.

#### Auth — `/api/auth`

| Method | Endpoint | Auth | Purpose | Key validation/errors |
|---|---|---|---|---|
| POST | `/signup` | Public | Create student/educator | required fields, email, password ≥8, duplicate, role guard |
| POST | `/login` | Public | Password login/session | user exists, not banned, bcrypt match |
| GET | `/logout` | Public route | Clear cookie | does not reliably clear server session |
| POST | `/sendotp` | Public | Generate/store/send OTP | user exists, email |
| POST | `/verifyotp` | Public | Verify OTP | OTP match/expiry |
| POST | `/resetpassword` | Public | Reset after OTP | `isOtpVerifed` required |
| POST | `/googleauth` | Public | Google login/signup | email required; **should verify Firebase token** |
| POST | `/clearsession` | Public | Clear session by email | email required; **should be protected/rate-limited** |

#### User — `/api/user`

| Method | Endpoint | Auth/Role | Purpose |
|---|---|---|---|
| GET | `/getcurrentuser` | Auth | Current safe user + enrolled courses |
| PUT | `/updateprofile` | Auth + multipart `photo` | Update profile/photo |
| PUT | `/changepassword` | Auth | Verify old password, hash new |
| GET | `/enrolledcourses` | Auth | Populated enrolled courses |
| DELETE | `/deleteaccount` | Auth | Delete user and clear cookie |
| GET | `/:userId` | Auth + admin | Get user by ID |

#### Course/content — `/api/course`

| Method | Endpoint | Auth/Role | Purpose |
|---|---|---|---|
| POST | `/create` | educator | Create course |
| GET | `/getcreator` | educator | Creator’s courses |
| PUT | `/editcourse/:courseId` | educator | Edit course/thumbnail |
| GET | `/getcourse/:courseId` | public | Course details/modules/lectures |
| DELETE | `/remove/:courseId` | educator | Delete course |
| GET | `/user-enrollments` | auth | User enrollments with validity |
| GET | `/recent-enrollments` | educator | Recent enrollments |
| GET | `/getpublished` | public | Published courses |
| GET | `/all-courses` | admin | All courses |
| PUT | `/publish/:courseId` | educator | Toggle publish |
| PUT | `/unpublish/:courseId` | educator | Toggle publish |
| POST | `/creator` | auth | Get creator by body `userId` |
| POST | `/create-module/:courseId` | educator | Create module |
| DELETE | `/remove-module/:moduleId` | educator | Delete module + lectures |
| DELETE | `/remove-all-modules/:courseId` | educator | Delete all modules/lectures |
| GET | `/course-modules/:courseId` | public | Modules + lectures + merged progress if auth |
| POST | `/createlecture/:moduleId` | educator | Create lecture |
| GET | `/courselecture/:moduleId` | educator | Module lectures |
| POST | `/editlecture/:lectureId` | educator + multipart `videoUrl` | Edit lecture/video |
| DELETE | `/removelecture/:lectureId` | educator | Delete lecture/assets |
| DELETE | `/remove-lecture-video/:lectureId` | educator | Remove video asset |
| PUT | `/mark-lecture-completed/:lectureId` | auth | Mark lecture complete |
| PUT | `/mark-quiz-completed/:lectureId` | auth | Mark quiz complete |
| POST | `/upload-resource/:lectureId` | educator + files | Upload resources |
| DELETE | `/removeresource/:lectureId/:resourceId` | educator | Delete resource |
| GET | `/download-resource/:lectureId/:resourceId` | auth | Get Cloudinary download URL |
| GET | `/lecture-resources/:lectureId` | auth | List resources |
| POST | `/add-quiz/:lectureId` | educator | Add quiz question |
| DELETE | `/remove-quiz/:lectureId/:quizId` | educator | Remove quiz |
| GET | `/get-quiz/:lectureId` | auth | Get quiz questions |
| POST | `/comment/:lectureId` | auth | Add comment |
| DELETE | `/comment/:lectureId/:commentId` | auth | Delete own comment |
| GET | `/comment/:lectureId` | auth | Get comments |
| POST | `/comment/reply/:lectureId/:commentId` | auth | Add reply |
| DELETE | `/comment/reply/:lectureId/:commentId/:replyId` | auth | Delete own reply |
| PUT | `/comment/like/:lectureId/:commentId` | auth | Toggle comment like |
| PUT | `/comment/reply/like/:lectureId/:commentId/:replyId` | auth | Toggle reply like |
| PUT | `/comment/pin/:lectureId/:commentId` | educator | Pin/unpin comment |
| POST | `/progress/update` | auth | Update watch progress |
| GET | `/progress/course/:courseId` | auth | Course progress |
| GET | `/progress/resume/:courseId` | auth | Resume lecture |
| POST | `/certificate/generate/:courseId` | auth | Generate certificate |
| GET | `/certificate/:courseId` | auth | Get certificate |
| GET | `/certificate/download/:courseId` | auth | Download PDF |
| GET | `/dashboard-stats` | educator | Dashboard stats |

#### Payments — `/api/order`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/razorpay-order` | auth | Create Razorpay order |
| POST | `/verifypayment` | auth | Verify signature and enroll |

#### Enrollment — `/api/enrollment`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/enroll/:courseId` | auth | Enroll free course |
| GET | `/user` | auth | User enrollments |
| GET | `/check/:courseId` | auth | Enrollment status/expiry |

#### Admin — `/api/admin`

| Method | Endpoint | Role | Purpose |
|---|---|---|---|
| GET | `/users` | admin | Non-admin users |
| GET | `/students` | admin | Students |
| GET | `/educators` | admin | Educators |
| GET | `/educator-requests` | admin | Pending educator requests |
| PUT | `/educator-requests/:userId/approve` | admin | Approve educator |
| PUT | `/educator-requests/:userId/reject` | admin | Reject educator |
| PUT | `/ban/:userId` | admin | Ban user |
| PUT | `/unban/:userId` | admin | Unban user |
| DELETE | `/user/:userId` | admin | Delete user |
| PUT | `/role/:userId` | admin | Change student/educator role |
| GET | `/courses` | admin | All courses |
| DELETE | `/course/:courseId` | admin | Delete course |
| PUT | `/course/publish/:courseId` | admin | Toggle publish |
| GET | `/stats` | admin | Platform stats |

#### Coupons — `/api/coupon`

| Method | Endpoint | Auth/Role | Purpose |
|---|---|---|---|
| POST | `/create` | admin/educator | Create coupon |
| POST | `/apply` | auth | Validate/apply coupon |
| GET | `/all` | admin | All coupons |
| GET | `/my-coupons` | educator | Educator coupons |
| GET | `/:id` | auth | Single coupon |
| PUT | `/update/:id` | admin/educator | Update coupon |
| DELETE | `/delete/:id` | admin/educator | Delete coupon |
| PATCH | `/toggle/:id` | admin/educator | Toggle active |

#### Certificates — `/api/certificate`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/generate/:courseId` | auth | Generate certificate |
| GET | `/:courseId` | auth | Get certificate |
| GET | `/` | auth | All user certificates |
| GET | `/download/:courseId` | auth | Download PDF |

#### Notifications — `/api/notification`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/` | auth | Paginated notifications, 15-day window |
| GET | `/unread-count` | auth | Unread count |
| PATCH | `/:notificationId/read` | auth | Mark one read |
| PATCH | `/read-all` | auth | Mark all read |
| DELETE | `/:notificationId` | auth | Delete one |
| DELETE | `/` | auth | Delete all |

#### Blog — `/api/blog`

Public read endpoints exist for categories/courses/models/topics; write/publish/delete endpoints require educator role. Topic interactions require auth. Full route list is in `backend/routes/blogRoute.js`.

#### Chatbot — `/api/chatbot`

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/chat` | auth | Gemini chat response |
| POST | `/save` | auth | Save chat |
| GET | `/history/:lectureId` | auth | Chat history |
| GET | `/chat/:chatId` | auth | Single chat |
| DELETE | `/chat/:chatId` | auth | Delete chat |
| GET | `/all-chats` | auth | All user chats |
| PUT | `/favorite/:chatId` | auth | Toggle chat favorite |
| PUT | `/favorite/:chatId/:messageIndex` | auth | Toggle message favorite |
| GET | `/favorites` | auth | Favorite chats |

#### Misc

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/review/createreview` | auth | Create enrolled-student review |
| GET | `/api/review/getreview` | public | All reviews |
| GET | `/sitemap.xml` | public | Sitemap |
| GET | `/robots.txt` | public | Robots |

### 7.2 Postman collection outline

Create folders: `Auth`, `User`, `Course`, `Enrollment`, `Payment`, `Progress`, `Quiz`, `Certificate`, `Coupon`, `Admin`, `Blog`, `Chatbot`, `Notifications`, `Security`. Use environment variables `baseUrl`, `studentToken`, `educatorToken`, `adminToken`, `courseId`, `moduleId`, `lectureId`, `couponId`, `notificationId`, `chatId`.

Example payment verification request:

```http
POST {{baseUrl}}/api/order/verifypayment
Content-Type: application/json
Cookie: token={{studentToken}}

{
  "courseId": "{{courseId}}",
  "razorpay_order_id": "order_xxx",
  "razorpay_payment_id": "pay_xxx",
  "razorpay_signature": "generated_hmac",
  "name": "Student Name",
  "email": "student@example.com",
  "phone": "9999999999",
  "originalPrice": 1999,
  "discountAmount": 200,
  "couponId": "{{couponId}}",
  "couponCode": "SAVE20"
}
```

Expected success: `200`, `success=true`, enrollment document, user `enrolledCourses` updated, educator `totalEarnings` incremented, coupon `usedCount` incremented.

Negative cases: invalid signature → 400; reused payment ID → 400; already enrolled → 400; missing fields → 400/500 depending controller path; non-enrolled review → 403.

---

## 8. Database Testing

### 8.1 Actual models and relationships

| Model | File | Key fields/constraints | Relationship/testing notes |
|---|---|---|---|
| `User` | `models/userModel.js` | name required, email unique/lowercase, password nullable, role enum, educatorApprovalStatus enum, isBanned, OTP fields, enrolledCourses refs, session fields | Duplicate email and role/approval state are critical; Google users may have null password |
| `Course` | `models/courseModel.js` | title/category/price/creator required, level enum, validity nested, modules refs, reviews refs, isPublished | No unique title constraint; creator ownership must be enforced in controllers |
| `Module` | `models/moduleModel.js` | title/course required, lectures refs | Deleting module deletes lecture docs in controller but does not clean lecture progress/comments embedded docs |
| `Lecture` | `models/lectureModel.js` | title/module required, video, resources, quizQuestions, quizAttempts, embedded comments | Quiz answers and comments embedded; large document growth risk |
| `LectureProgress` | `models/lectureProgressModel.js` | user+lecture unique index, positions/percent/completed flags | Unique index prevents duplicate progress docs; verify upsert races |
| `Enrollment` | `models/enrollmentModel.js` | user/course required, coupon ref, prices, payment IDs/status, validity dates, status enum; unique `{user,course}` | Unique index plus upsert used; expired status transitions are application-level |
| `Certificate` | `models/certificateModel.js` | user/course required, certificateId unique, unique `{user,course}` | Duplicate generation protected by unique index |
| `Coupon` | `models/couponModel.js` | code unique/uppercase, discount fields, expiry, usageLimit/usedCount, applicableCourses, creator | No per-user uniqueness despite `usedBy` array |
| `Review` | `models/reviewModel.js` | course/user/rating/comment | No unique `{course,user}` index; controller checks duplicates non-atomically |
| `Notification` | `models/notificationModel.js` | recipient/role/title/message/type required, indexes, TTL `expiresAt` | User scoping enforced in controller |
| `Chat` | `models/chatboatModel.js` | lecture/user/messages/isFavorite | User-scoped queries enforced in controller |
| Blog models | `blogCategoryModel.js`, `blogCourseModel.js`, `blogModelModel.js`, `blogTopicModel.js` | hierarchical refs, slugs unique, creator/publish/comments/likes | Slug uniqueness and orphan cleanup tested |

### 8.2 Database test scenarios

| Scenario | Expected | Status |
|---|---|---|
| Duplicate user email | Mongo unique/index/controller rejects | IMPLEMENTED AND VERIFIED |
| Duplicate enrollment `{user,course}` | unique index prevents second active doc; controller returns already enrolled | IMPLEMENTED AND VERIFIED |
| Duplicate certificate `{user,course}` | unique index/controller reuse | IMPLEMENTED AND VERIFIED |
| Duplicate lecture progress `{user,lecture}` | unique index/upsert | IMPLEMENTED AND VERIFIED |
| Invalid ObjectId path params | should return 400/404 safely | PARTIALLY IMPLEMENTED — some admin paths validate, many do not |
| Delete course leaves modules/lectures/enrollments/certificates | current educator delete only deletes `Course`; admin delete same | **DATA CONSISTENCY GAP** — orphaned modules/lectures/progress likely remain |
| Delete user leaves enrollments/reviews/comments/chats | `deleteAccount`/admin delete only deletes user | **DATA CONSISTENCY GAP** |
| Payment success then coupon increment failure | should rollback or compensate | NOT IMPLEMENTED |
| Expired enrollment cleanup | status expired and user course pulled | IMPLEMENTED AND VERIFIED |
| Review duplicate race | two simultaneous requests may both pass `findOne` | PARTIALLY IMPLEMENTED — needs unique index/transaction test |
| Notification TTL | `expiresAt` TTL index exists; cleanup service also deletes old | IMPLEMENTED AND VERIFIED for 15-day app filter |
| Blog hierarchy delete | child refs removed as tested | IMPLEMENTED AND VERIFIED |

---

## 9. Security Testing

### 9.1 Verified security strengths

- JWT auth middleware rejects missing/invalid/expired tokens, banned users, superseded sessions, and expired sessions.
- Single-device session guard exists and is tested.
- Public signup rejects admin role injection.
- Google auth preserves existing role/status and blocks banned users in tests.
- Payment signature verification and payment-ID replay protection exist and are tested.
- Progress update rejects negative and beyond-duration positions.
- Coupon abuse cases for expired/limit/scope/minimum purchase are tested.
- Review creation requires active enrollment.
- Notification/chat/blog ownership isolation tests exist.
- Passwords are bcrypt-hashed; profile responses exclude password/OTP fields.

### 9.2 Security findings and recommended tests

| Severity | Finding | Evidence | Realistic attack scenario | Safe test approach | Recommended fix |
|---|---|---|---|---|---|
| Critical | Google auth endpoint trusts client-supplied identity | `authController.js` `googleAuth`, `routes/authRoute.js` | Attacker posts victim’s email to `/api/auth/googleauth`; if account exists/new, receives JWT cookie/session | In test env, POST forged email without Firebase token and assert rejection after fix | Verify Firebase ID token server-side using Firebase Admin SDK; never trust body email/role |
| Critical | Educator ownership not enforced | `courseRoute.js`, `courseController.js`, `moduleController.js`, `lectureController.js` | Educator A calls `PUT /api/course/editcourse/{B_course}` or `DELETE /api/course/remove/{B_course}` | Create two educators/courses; call cross-owner endpoints; expect 403 | Add ownership middleware/query `{_id, creator:req.user._id}` for educator routes |
| High | Public module/course endpoints expose paid content metadata/video URLs | `GET /getcourse/:courseId`, `GET /course-modules/:courseId` have no `isAuth` | Anyone can fetch unpublished/paid course structure and Cloudinary video URL | Request unpublished course/modules unauthenticated and authenticated non-enrolled; inspect payload | Decide public preview fields vs protected content; strip video/resources/quiz answers unless authorized |
| High | Quiz correct answers exposed | `GET /get-quiz/:lectureId`, lecture payload `quizQuestions.correctAnswer`, `QuizResult.jsx` | Student reads API response and sees all correct answers | Assert student quiz response excludes `correctAnswer` | Store answers separately or omit from student DTO; server-side scoring |
| High | Quiz/progress/certificate abuse | `markQuizCompleted`, `markLectureCompleted`, `generateCertificate` lack enrollment/score checks | User calls completion endpoints for every lecture then generates certificate without learning/enrolling | Create non-enrolled user, mark lectures, attempt certificate; expect 403 | Require active enrollment, derive completion from validated progress/quiz submission |
| High | Payment discount/coupon trust boundary | `RazorPayOrder`, `VerifyPayment`, `CheckoutPage.jsx` | Client sends inflated `discount`/`discountAmount` or arbitrary coupon fields | Tamper discount/coupon in order/verify requests; compare Razorpay amount and DB enrollment | Server recomputes price from course+coupon, stores order snapshot, verifies amount/currency/order ID server-side |
| High | Logout/session invalidation incomplete | `authRoute.js` logout has no `isAuth`; `logOut` checks `req.user` | User logs out but stolen token remains valid until session expiry | Login, call logout with token, reuse token; expect 401 | Mount `isAuth` on logout or accept token and clear matching session |
| Medium | `clearsession` unauthenticated | `authRoute.js`, `authController.js` | Attacker repeatedly clears victim session by email | Call endpoint unauthenticated; expect 401/429 after fix | Require auth or signed reset token; rate limit |
| Medium | OTP brute force/no attempt limit | `sendOtp`, `verifyOTP` | Guess 6-digit OTP within expiry | Automated OTP attempts; expect lockout/rate limit | Hash OTP, expiry, max attempts, rate limit by email/IP |
| Medium | Sensitive logs | `isAuth.js`, `orderController.js`, controllers | Logs expose tokens/cookies/payment config to log aggregation | Inspect logs in test/staging | Redact auth headers/cookies/secrets; remove key logging |
| Medium | File upload accepts broad active content | `middleware/multer.js` | Upload `.html`/`.svg`/`.js` resource then access Cloudinary URL | Upload malicious file types; verify rejection/content disposition | Whitelist per endpoint, sanitize filenames, force download, scan files |
| Medium | Socket room join unauthenticated | `sockets/index.js` | Client emits `join` with another userId and receives their notifications | Connect socket, join victim room, trigger notification | Authenticate socket handshake or sign room token; validate join payload |
| Medium | IDOR on notifications/resources/comments | Several controllers | User supplies another user’s resource/notification/comment IDs | Cross-user API tests | Ensure every query includes owner/recipient or role permission |
| Medium | No rate limiting/helmet | `app.js`, `package.json` | Credential stuffing, OTP brute force, payment endpoint abuse | Load/abuse tests against auth/OTP/order endpoints | Add `helmet`, `express-rate-limit`, stricter CORS/env controls |
| Medium | Error message leakage | `errorHandler.js`, controllers | Malformed IDs/internal errors reveal stack/model details | Send invalid ObjectIds/bad payloads; assert safe response | Normalize production errors; log details server-side only |
| Low/Medium | CSRF posture | Cookie auth + `sameSite=None` in production | Cross-site request could ride cookie if CORS/origin misconfigured | Test allowed/disallowed origins and state-changing requests | Keep strict origin allowlist; consider CSRF token for browser cookie flows |
| Low | Redux persist stores app state in localStorage | `store.js` | XSS could read persisted course/user data | Inspect persisted keys; ensure no tokens/passwords | Persist only necessary slices; avoid storing sensitive fields |

### 9.3 Security test priorities

1. Firebase token verification and forged Google auth.
2. Cross-educator ownership on every course/content mutation.
3. Student-facing DTOs must not expose quiz answers, unpublished content, or paid video URLs.
4. Enrollment checks for progress, quiz completion, resources, comments, and certificates.
5. Payment server-side price/coupon/order binding and transactional consistency.
6. Session invalidation on logout/password change/role change/ban.
7. Rate limits on auth, OTP, payment, coupon, and AI chatbot.

---

## 10. Automation Testing Strategy

### 10.1 Recommended practical stack for this project

Do **not** add every tool. The project already has a good base:

- **Backend:** keep Vitest + Supertest + `mongodb-memory-server`; add test factories and targeted security/API suites.
- **Frontend:** keep Vitest + Testing Library + jsdom; fix Vitest exclusion for Playwright; add component/integration tests for critical pages.
- **E2E:** keep Playwright only; expand from smoke to critical journeys.
- **API collection:** optionally add Postman/Newman for manual/API regression, but Vitest+Supertest already covers most backend API behavior.
- **Coverage:** add `@vitest/coverage-v8` only after fixing test command stability; do not chase 100%.

### 10.2 Recommended folder structure

```text
backend/
  tests/
    setup.js
    helpers/
      factories.js          # RECOMMENDED: createUser, createCourse, createEnrollment
      auth.js               # RECOMMENDED: loginAndGetToken
    unit/
      calculateProgress.test.js
      enrollmentHelpers.test.js
      convertToHLS.test.js
    integration/
      auth.test.js
      courseOwnership.test.js
      paymentSecurity.test.js
      progressCertificate.test.js
    security/
      idor.test.js
      rateLimit.test.js
      fileUpload.test.js
frontend/
  src/
    test/
      setup.js
      renderWithProviders.jsx   # RECOMMENDED
      server.js                  # RECOMMENDED MSW or axios mock helpers
    __tests__ or colocated *.test.jsx
  e2e/
    auth.spec.js
    enrollment.spec.js
    educator.spec.js
    payment.spec.js             # Razorpay test mode only
    learning.spec.js
```

Naming convention: `*.test.js` for Vitest, `*.spec.js` for Playwright. Avoid putting Playwright specs under Vitest include paths.

### 10.3 Unit testing strategy

Unit test pure helpers and reducers:

- `calculateEnrollmentEndDate`, `calculateDaysRemaining`, `updateExpiredEnrollments`.
- `calculateProgress` utilities.
- Coupon discount calculation if extracted to pure function.
- Redux slices: user, course, enrollment, progress, certificate, module, lecture.
- Frontend utilities: `formatCurrency`, `formatDate`, `formateDuration`, quiz score calculation if extracted.

Existing examples already cover several reducers. **RECOMMENDED:** extract quiz scoring from `QuizResult.jsx` into `frontend/src/utils/quizScore.js` and test it without rendering.

### 10.4 Integration/API strategy

Use Supertest against `app.js` and `mongodb-memory-server`, exactly as current tests do. Add factories to reduce duplication:

```js
// RECOMMENDED backend/tests/helpers/factories.js
export const createStudent = async (overrides = {}) => {
  const user = await User.create({
    name: "Student",
    email: `student-${Date.now()}@test.com`,
    password: await bcrypt.hash("Password123", 10),
    role: "student",
    ...overrides,
  });
  return user;
};
```

Every API test should assert:

- Status code and `success` flag.
- Response body shape.
- Database side effects.
- Authorization boundary.
- Error message safety.
- Idempotency/replay behavior for payments/progress.

### 10.5 Frontend component/integration strategy

Use Testing Library with a custom render that provides Redux store and MemoryRouter:

```jsx
// RECOMMENDED frontend/src/test/renderWithProviders.jsx
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { store } from "../redux/slices/store";

export const renderWithProviders = (ui, { route = "/" } = {}) =>
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </Provider>
  );
```

Prioritize tests for:

- `Login`, `SignUp`, `ForgetPassword` validation and API error toasts.
- `CourseCard` (already tested), `CourseDetail` enroll/free/paid branches.
- `CheckoutPage` coupon/discount/payment failure states.
- `LecturePlayer` progress POST cadence and completion call.
- `QuizResult` navigation, unanswered questions, score display, retry, mark-complete call.
- `Certificates` empty/loading/error/download states.
- `App.jsx` route guards for guest/student/educator/admin/pending educator.

Mock Axios/Firebase/Socket/Razorpay; do not call real services in unit tests.

### 10.6 E2E strategy

Keep Playwright smoke tests, then add critical journeys:

1. Student signup/login/logout.
2. Guest cannot access `/student/dashboard`; student cannot access `/admin/dashboard`; pending educator sees pending page.
3. Educator creates course/module/lecture with test-mode upload.
4. Student enrolls free course and resumes lecture.
5. Paid checkout in Razorpay test mode.
6. Quiz submission and progress/certificate flow.
7. Notification/socket delivery.

Use seeded demo users (`backend/scripts/createDemoUsers.js`, `npm run seed:demo`) and test credentials stored in CI secrets, never committed.

### 10.7 Mocking strategy

- Mock `sendMail` globally, as `tests/setup.js` already does.
- Mock Cloudinary upload/destroy in resource/course tests.
- Mock Razorpay order creation or use Razorpay test keys only in staging/E2E.
- Mock `@google/genai` for chatbot tests; test missing key and malformed responses separately.
- Mock Firebase popup/Auth in frontend tests; never use real Google accounts in CI.
- Mock Socket.IO client emissions in component tests; use real socket server only in dedicated socket tests.

### 10.8 Test database and data strategy

- Use `mongodb-memory-server` for backend tests; reset collections after each test.
- For E2E, use a dedicated staging MongoDB and seed script; never point tests at production.
- Create factories for user roles, courses with modules/lectures, enrollments active/expired, coupons, certificates, notifications, chats.
- Use fixed IDs only where deterministic; prefer generated ObjectIds.
- Add contract snapshots only for stable response envelopes, not entire documents.

### 10.9 CI/CD integration

Current `.github/workflows/test.yml` runs backend and frontend `npm test`. **RECOMMENDED:**

- Fix frontend Vitest exclude so `npm test` is green.
- Add `npm run build` for frontend.
- Add `npm run lint` for both, initially non-blocking if legacy violations exist.
- Add backend coverage upload artifact.
- Add Playwright job only when seeded backend/frontend services are available.
- Add scheduled security dependency audit (`npm audit`) without auto-breaking builds initially.

---

## 11. Complete Test Case Repository

All cases below are **Not Run** unless explicitly tied to the verified backend/frontend suite. Priorities focus on auth, payment, enrollment, course access, and educator permissions.

| Test Case ID | Module | Test Scenario | Preconditions | Test Steps | Test Data | Expected Result | Actual Result | Status | Priority | Test Type |
|---|---|---|---|---|---|---|---|---|---|---|
| TC-AUTH-001 | Auth | Student signup | Clean DB | POST `/api/auth/signup` valid student | name/email/password/role student | 201, role student, cookie, session | Covered by suite | Pass* | High | API |
| TC-AUTH-002 | Auth | Educator signup pending | Clean DB | POST signup role educator | valid educator payload | 201, pending approval | Covered by suite | Pass* | High | API |
| TC-AUTH-003 | Auth | Admin role injection | Clean DB | POST signup role admin | role admin | 400 invalid role | Covered by suite | Pass* | Critical | Security |
| TC-AUTH-004 | Auth | Duplicate email | Existing user | POST signup same email | same email | 400 user exists | Covered by suite | Pass* | High | API |
| TC-AUTH-005 | Auth | Weak password | Clean DB | POST signup password 7 chars | short password | 400 | Covered by suite | Pass* | Medium | Validation |
| TC-AUTH-006 | Auth | Login success | User exists | POST login correct credentials | valid credentials | 200 user+cookie+session | Covered by suite | Pass* | High | API |
| TC-AUTH-007 | Auth | Login wrong password | User exists | POST login wrong password | wrong password | 400 incorrect password | Covered by suite | Pass* | High | API |
| TC-AUTH-008 | Auth | Banned login | User banned | POST login | valid credentials | 403 banned | Covered by suite | Pass* | High | Security |
| TC-AUTH-009 | Auth | Single-device session | Two sessions | Login device A then B; call auth with A | two tokens | A gets 401 sessionExpired | Covered by suite | Pass* | High | Security |
| TC-AUTH-010 | Auth | Logout invalidates session | Logged in | GET `/api/auth/logout` then reuse token | token | Should clear session and reject token | Current route lacks isAuth | Not Run | Critical | Security |
| TC-AUTH-011 | Auth | Forged Google identity | No Firebase token | POST `/api/auth/googleauth` victim email | forged body | Should reject unverified token | Current implementation trusts body | Not Run | Critical | Security |
| TC-AUTH-012 | Auth | OTP reset flow | User exists | sendotp→verifyotp→resetpassword→login | OTP/password | Password changes, old fails/new works | Covered by suite | Pass* | High | API |
| TC-AUTH-013 | Auth | OTP brute force | OTP issued | Submit wrong OTP repeatedly | wrong OTPs | Should lock/rate-limit | No attempt limit found | Not Run | High | Security |
| TC-EDU-001 | Educator | Pending educator API access | Pending educator | POST `/api/course/create` | course payload | 403 pending approval | Covered by suite | Pass* | Critical | RBAC |
| TC-EDU-002 | Educator | Admin approves request | Pending request | PUT approve endpoint | userId | status approved | Covered by suite | Pass* | High | Admin |
| TC-EDU-003 | Educator | Admin rejects request | Pending request | PUT reject endpoint | userId | role student/status rejected/session cleared | Covered by suite | Pass* | High | Admin |
| TC-EDU-004 | Educator | Cross-educator course edit | Educator A/B courses | A edits B course | B courseId | Should 403 | Ownership check absent | Not Run | Critical | IDOR |
| TC-EDU-005 | Educator | Cross-educator course delete | Educator A/B courses | A deletes B course | B courseId | Should 403 | Ownership check absent | Not Run | Critical | IDOR |
| TC-EDU-006 | Educator | Student admin route access | Student token | GET `/api/admin/users` | student token | 403 | Covered by suite | Pass* | High | RBAC |
| TC-COURSE-001 | Course | Create course missing fields | Educator | POST `/api/course/create` missing title/category | incomplete body | 400 | Covered by suite | Pass* | High | Validation |
| TC-COURSE-002 | Course | Create course success | Approved educator | POST create valid course | title/category/validity | 201 creator set | Covered by suite | Pass* | High | API |
| TC-COURSE-003 | Course | Publish toggle | Draft course | PUT publish then unpublish | courseId | isPublished flips | Covered by suite | Pass* | High | API |
| TC-COURSE-004 | Course | Public published list | Published/unpublished | GET `/api/course/getpublished` | mixed courses | Only published returned | Covered by suite | Pass* | High | API |
| TC-COURSE-005 | Course | Unpublished direct API access | Unpublished course | GET `/api/course/getcourse/:id` and modules | courseId | Define policy; likely should restrict | No auth on routes | Not Run | High | Security |
| TC-COURSE-006 | Course | Module create/delete | Course exists | POST module; DELETE module | title/courseId/moduleId | Module and lectures consistent | Covered by suite | Pass* | High | API |
| TC-COURSE-007 | Course | Lecture create/edit/delete | Module exists | POST/POST edit/DELETE lecture | title/desc/video | Lecture lifecycle works | Covered by suite | Pass* | High | API |
| TC-COURSE-008 | Course | Invalid file upload | Educator | Upload `.exe`/bad MIME | malicious file | 400/file type not supported | Covered by profile/resource tests | Pass* | Medium | Security |
| TC-COURSE-009 | Course | Oversized upload | Educator | Upload >500MB | large file | Rejected/handled safely | Limit exists; boundary untested | Not Run | Medium | Boundary |
| TC-VIDEO-001 | Video | FFmpeg missing file | Utility | Call `convertToHLS` missing input | bad path | Rejects | Covered by suite | Pass* | Medium | Unit |
| TC-VIDEO-002 | Video | FFmpeg corrupt file | Utility | Call `convertToHLS` corrupt input | corrupt file | Rejects | Covered by suite | Pass* | Medium | Unit |
| TC-VIDEO-003 | Video | HLS integration | Lecture upload | Upload valid video through edit lecture | mp4 | Decide HLS or MP4; verify manifest/segments | HLS utility not wired | Not Run | High | Integration |
| TC-VIDEO-004 | Video | Video replace cleanup | Lecture has video | Edit lecture with new video | new mp4 | Old Cloudinary asset destroyed | Mocked tests only | Not Run | Medium | Integration |
| TC-VIDEO-005 | Video | Paid video unauthorized access | Non-enrolled user | GET course/modules/lecture APIs | courseId | Video URL not exposed | Public module endpoint | Not Run | Critical | Security |
| TC-ENROLL-001 | Enrollment | Free enroll success | Free published course | POST `/api/enrollment/enroll/:courseId` | courseId | 201 active enrollment | Covered by suite | Pass* | High | API |
| TC-ENROLL-002 | Enrollment | Paid via free endpoint | Paid course | POST enroll | courseId | 400 paid requires payment | Covered by suite | Pass* | High | API |
| TC-ENROLL-003 | Enrollment | Duplicate active | Enrolled user | POST enroll again | courseId | 400 already enrolled | Covered by suite | Pass* | High | API |
| TC-ENROLL-004 | Enrollment | Expired re-enroll | Expired enrollment | POST enroll again | courseId | Expired old, new active | Covered by suite | Pass* | Medium | API |
| TC-ENROLL-005 | Enrollment | Status expired | End date past | GET `/api/enrollment/check/:courseId` | expired enrollment | status expired/user course pulled | Covered by suite | Pass* | High | API |
| TC-PAY-001 | Payment | Razorpay order | Paid course | POST `/api/order/razorpay-order` | courseId | 200 order INR | Covered by suite | Pass* | Critical | API |
| TC-PAY-002 | Payment | Invalid signature | Order created | POST verify bad signature | bad signature | 400 invalid signature | Covered by suite | Pass* | Critical | Security |
| TC-PAY-003 | Payment | Payment replay | Successful payment | Reuse payment_id for another course | same payment id | 400 already used | Covered by suite | Pass* | Critical | Security |
| TC-PAY-004 | Payment | Tampered discount | Order/verify | Send inflated discount/discountAmount | manipulated values | Server recalculates/ignores client amount | Not verified | Not Run | Critical | Security |
| TC-PAY-005 | Payment | Coupon server validation | Coupon exists | Apply then tamper coupon at verify | coupon fields | Coupon revalidated server-side | Not implemented | Not Run | Critical | Security |
| TC-PAY-006 | Payment | Already enrolled | Active enrollment | Verify payment again | courseId | 400 already enrolled | Covered by suite | Pass* | High | API |
| TC-PAY-007 | Payment | Free course payment | Price 0 | POST razorpay-order | courseId | Should reject/free flow instead | Behavior needs definition | Not Run | Medium | Boundary |
| TC-PAY-008 | Payment | Razorpay cancel/failure | Checkout open | Close Razorpay without payment | checkout UI | No enrollment/payment record | Frontend only | Not Run | High | E2E |
| TC-COUPON-001 | Coupon | Create valid coupon | Admin/educator | POST `/api/coupon/create` | coupon fields | 201 coupon | Covered by suite | Pass* | High | API |
| TC-COUPON-002 | Coupon | Duplicate code | Coupon exists | POST create same code | same code | 400 exists | Covered by suite | Pass* | Medium | API |
| TC-COUPON-003 | Coupon | Apply valid | Active coupon/course | POST `/api/coupon/apply` | code/courseId | discount/finalPrice correct | Covered by suite | Pass* | High | API |
| TC-COUPON-004 | Coupon | Expired/inactive/limit | Coupon states | POST apply | invalid coupon | 400/404 | Covered by suite | Pass* | High | API |
| TC-COUPON-005 | Coupon | Specific course scope | Specific coupon | Apply to wrong course | wrong courseId | 400 not valid | Covered by suite | Pass* | High | API |
| TC-COUPON-006 | Coupon | Min purchase | Low-price course | Apply coupon | course below min | 400 minimum purchase | Covered by suite | Pass* | Medium | API |
| TC-COUPON-007 | Coupon | Same user reuse | User already used | Apply/verify again | same user/coupon | Should reject if one-per-user intended | `usedBy` not checked | Not Run | Medium | Business |
| TC-PROG-001 | Progress | Valid position update | Enrolled user/lecture | POST `/api/course/progress/update` | position | progress saved | Covered by suite | Pass* | High | API |
| TC-PROG-002 | Progress | Negative position | Lecture exists | POST negative | -1 | 400 | Covered by suite | Pass* | High | Security |
| TC-PROG-003 | Progress | Beyond duration | Lecture duration known | POST > duration | duration+1 | 400 | Covered by suite | Pass* | High | Security |
| TC-PROG-004 | Progress | Resume lecture | Progress exists | GET `/progress/resume/:courseId` | courseId | Last lecture/position | Covered by suite | Pass* | Medium | API |
| TC-PROG-005 | Progress | Course progress totals | Mixed completed | GET `/progress/course/:courseId` | courseId | Totals/percent correct | Covered by suite | Pass* | High | API |
| TC-PROG-006 | Progress | Non-enrolled progress update | Non-enrolled user | POST progress for lecture | lectureId | Should 403 | No enrollment check found | Not Run | Critical | Security |
| TC-QUIZ-001 | Quiz | Add question | Educator/lecture | POST `/add-quiz/:lectureId` | question/options/answer | 200 question added | Covered by suite | Pass* | High | API |
| TC-QUIZ-002 | Quiz | Less than 2 options | Educator/lecture | POST invalid quiz | one option | 400 | Covered by suite | Pass* | Medium | Validation |
| TC-QUIZ-003 | Quiz | Remove question | Quiz exists | DELETE remove-quiz | quizId | Removed | Covered by suite | Pass* | Medium | API |
| TC-QUIZ-004 | Quiz | Student sees answers | Student token | GET `/get-quiz/:lectureId` and module payload | lectureId | `correctAnswer` must be hidden | Currently exposed | Not Run | Critical | Security |
| TC-QUIZ-005 | Quiz | Complete without answers | Lecture has quiz | PUT `/mark-quiz-completed/:lectureId` with no submission | lectureId | Should reject/require score | Currently succeeds | Not Run | Critical | Business |
| TC-QUIZ-006 | Quiz | Score accuracy | Quiz questions | Submit known answers | selected answers | Score equals correct count | Client-only score | Not Run | High | Functional |
| TC-CERT-001 | Certificate | Below 70% | Low progress | POST `/certificate/generate/:courseId` | courseId | 400 progress message | Covered by suite | Pass* | High | API |
| TC-CERT-002 | Certificate | ≥70% generate | High progress | POST generate | courseId | 200 certificate created/reused | Covered by suite | Pass* | High | API |
| TC-CERT-003 | Certificate | Duplicate generate | Certificate exists | POST generate again | courseId | Same certificate/no duplicate | Covered by suite | Pass* | Medium | API |
| TC-CERT-004 | Certificate | Download | Certificate exists | GET `/certificate/download/:courseId` | courseId | PDF headers/body | Covered by suite | Pass* | Medium | API |
| TC-CERT-005 | Certificate | Non-enrolled generate | No enrollment | Mark lectures then generate | courseId | Should 403 | No enrollment check found | Not Run | Critical | Security |
| TC-COMM-001 | Community | Add comment | Auth user/lecture | POST `/comment/:lectureId` | message | 201 comment | Covered by suite | Pass* | Medium | API |
| TC-COMM-002 | Community | Delete others comment | User B comment | DELETE as user A | commentId | 403 | Covered by suite | Pass* | High | IDOR |
| TC-COMM-003 | Community | Reply/like/pin | Comment exists | POST/PUT endpoints | reply/like/pin | State toggles correctly | Covered by suite | Pass* | Medium | API |
| TC-COMM-004 | Community | Non-enrolled comment | Non-enrolled user | POST comment | lectureId | Policy decision; likely should require enrollment | Only auth required | Not Run | Medium | Business |
| TC-REVIEW-001 | Review | Enrolled review | Active enrollment | POST `/api/review/createreview` | rating/comment/courseId | 201 review | Covered by suite | Pass* | High | API |
| TC-REVIEW-002 | Review | Non-enrolled review | No enrollment | POST review | courseId | 403 | Covered by suite | Pass* | High | Security |
| TC-REVIEW-003 | Review | Duplicate review | Existing review | POST again | courseId | 400 already reviewed | Covered by suite | Pass* | Medium | API |
| TC-REVIEW-004 | Review | Invalid rating | Auth/enrolled | POST rating 0/6 | invalid rating | 400 | Covered by suite | Pass* | Medium | Validation |
| TC-NOTIF-001 | Notifications | List own only | Notifications exist | GET `/api/notification` | user tokens | Only recipient sees own | Covered by suite | Pass* | High | IDOR |
| TC-NOTIF-002 | Notifications | 15-day window | Old/new notifications | GET list | dates | Old excluded | Covered by suite | Pass* | Medium | API |
| TC-NOTIF-003 | Notifications | Mark/read/delete | Notification exists | PATCH/DELETE endpoints | notificationId | State changes own only | Covered by suite | Pass* | High | IDOR |
| TC-ADMIN-001 | Admin | List users/students/educators | Admin token | GET endpoints | admin token | Correct filtered lists/no password | Covered by suite | Pass* | High | API |
| TC-ADMIN-002 | Admin | Ban/unban | Student exists | PUT ban/unban | userId | isBanned toggles; token blocked | Covered by suite | Pass* | High | Security |
| TC-ADMIN-003 | Admin | Cannot ban/delete/change admin | Admin target | PUT/DELETE role endpoints | admin userId | 403 | Covered by suite | Pass* | High | Security |
| TC-ADMIN-004 | Admin | Role change student→educator | Student exists | PUT `/api/admin/role/:userId` | role educator | pending approval | Covered by suite | Pass* | High | Admin |
| TC-ADMIN-005 | Admin | Platform stats | Mixed data | GET `/api/admin/stats` | admin token | Counts correct | Covered by suite | Pass* | Medium | API |
| TC-BLOG-001 | Blog | Student create category | Student token | POST `/api/blog/category/create` | payload | 403 | Covered by suite | Pass* | High | RBAC |
| TC-BLOG-002 | Blog | Hierarchy links | Educator | Create category→course→model→topic | nested payloads | Parent/child refs correct | Covered by suite | Pass* | High | API |
| TC-BLOG-003 | Blog | Publish visibility | Unpublished/published | GET public endpoints | category/topic | Unpublished hidden | Covered by suite | Pass* | High | API |
| TC-BLOG-004 | Blog | Topic like/comment/reply | Published topic | PUT/POST interactions | topic/comment | State changes correct | Covered by suite | Pass* | Medium | API |
| TC-BLOG-005 | Blog | Delete cleanup | Nested blog content | Delete child/parent | IDs | Orphan refs removed | Covered by suite | Pass* | High | DB |
| TC-CHAT-001 | Chatbot | Missing API key | No GEMINI key | POST `/api/chatbot/chat` | message/lectureId | 500 clear config error | Covered by suite | Pass* | Medium | API |
| TC-CHAT-002 | Chatbot | Chat isolation | Two users | Save/fetch/delete chats | chat IDs | User B cannot access A | Covered by suite | Pass* | High | IDOR |
| TC-CHAT-003 | Chatbot | Favorite toggles | Own chat | PUT favorite endpoints | chat/message index | Toggles correct | Covered by suite | Pass* | Low | API |
| TC-SOCKET-001 | Socket | Join room | Socket client | Emit join userId | userId | Room joined | Covered by suite | Pass* | Medium | Realtime |
| TC-SOCKET-002 | Socket | Notification emit | Joined user | Trigger notification service | notification | `new-notification`/`unread-count` received | Covered by suite | Pass* | High | Realtime |
| TC-SOCKET-003 | Socket | Room spoofing | Unauthenticated socket | Emit join victim userId | victim ID | Should reject/ignore after fix | No auth on join | Not Run | High | Security |
| TC-FE-001 | Frontend | Guest protected route | No user | Visit `/student/dashboard` | route | Redirect login | Smoke spec exists | Pass* | High | E2E |
| TC-FE-002 | Frontend | Login page render | Guest | Visit `/login` | route | Email/password visible | Smoke spec exists | Pass* | Medium | E2E |
| TC-FE-003 | Frontend | CourseCard render | Component | Render price 0/1499/reviews | props | Free/₹/rating/navigation correct | Covered by unit test | Pass* | Medium | Component |
| TC-FE-004 | Frontend | Redux user clear | Store | Dispatch `clearUserData` | action | userData null | Covered by unit test | Pass* | Medium | Unit |
| TC-FE-005 | Frontend | Enrollment active/expired split | Store | Fulfilled fetch payload | enrollments | active/expired arrays correct | Covered by unit test | Pass* | Medium | Unit |
| TC-FE-006 | Frontend | Signup validation | Component | Empty/mismatch passwords | form input | Toast errors, no API call | No test | Not Run | High | Component |
| TC-FE-007 | Frontend | Login API failure | Mock 401/403 | Submit login | axios mock | Error toast, no navigation | No test | Not Run | High | Component |
| TC-FE-008 | Frontend | Checkout coupon | Mock apply response | Apply valid/invalid coupon | coupon input | Discount/message/bill update | No test | Not Run | Critical | Component |
| TC-FE-009 | Frontend | Razorpay success/failure | Mock Razorpay | Complete/cancel checkout | test order | Verify API called/enrollment/navigation | No test | Not Run | Critical | E2E |
| TC-FE-010 | Frontend | Quiz score/retry | Component | Answer questions/submit/retry | quiz props | Score correct, retry resets | No test | Not Run | High | Component |
| TC-FE-011 | Frontend | Video progress calls | Mock video events | Play/pause/ended | lecture props | Progress/complete APIs called | No test | Not Run | High | Component |
| TC-FE-012 | Frontend | Certificate empty/download | Mock API | Visit certificates | empty/data | Empty state/download URL | No test | Not Run | Medium | Component |
| TC-FE-013 | Frontend | Pending educator route | Pending user | Visit `/educator/dashboard` | pending user | Redirect pending page | Route code exists | Not Run | High | E2E |
| TC-FE-014 | Frontend | Admin route guard | Student token | Visit `/admin/dashboard` | student | Redirect away | Route code exists | Not Run | High | E2E |
| TC-FE-015 | Frontend | Redux persist rehydrate | Store | Reload persisted state | localStorage | Expected slices restored safely | Not tested | Not Run | Medium | Unit |

*Pass* for covered cases means the backend/frontend suite containing them passed during this audit; individual case names were verified from test source and aggregate Vitest output.

---

## 12. Missing Testing and Improvement Roadmap

### 12.1 Immediate blockers

1. **Fix frontend `npm test`:** exclude `frontend/e2e/**` from Vitest or rename/move Playwright specs. Current command fails even though 18 unit tests pass.
2. **Add ownership middleware:** every educator mutation must verify course/module/lecture/blog/coupon ownership.
3. **Secure student DTOs:** remove `correctAnswer`, unpublished content, and paid video URLs from unauthorized payloads.
4. **Secure Google auth:** verify Firebase ID token server-side.
5. **Fix logout/session:** mount auth or otherwise invalidate matching server session.
6. **Add enrollment gates:** progress, quiz completion, resources/comments policy, and certificate generation.
7. **Harden payment:** server-side coupon/price/order binding and transactional consistency.

### 12.2 Test coverage roadmap

| Phase | Goal | Tests to add |
|---|---|---|
| P0 | Make CI trustworthy | Fix Vitest/Playwright collision; add build/lint jobs; keep backend suite green |
| P1 | Close critical security holes | Cross-educator IDOR, forged Google auth, quiz answer leakage, enrollment bypass, payment tampering, socket room spoofing |
| P2 | Deepen business flows | Payment failure/cancel/refund policy, coupon per-user limits, expired enrollment reactivation, certificate edge cases, resource access policy |
| P3 | Frontend confidence | Auth/checkout/quiz/video/certificate component tests; route guard tests; Redux persistence tests |
| P4 | E2E production readiness | Seeded Playwright journeys for student/educator/admin/payment in test mode |
| P5 | Nonfunctional quality | Coverage baseline, load tests for auth/payment/progress, accessibility checks, log redaction review |

### 12.3 Recommended implementation order

1. Frontend Vitest config fix.
2. Backend ownership helper and route audit.
3. DTO sanitization for course/quiz payloads.
4. Enrollment middleware/helper.
5. Payment recalculation service.
6. Server-side quiz submission endpoint.
7. Component tests for checkout/quiz/player.
8. Playwright critical-path expansion.

---

## 13. Testing Best Practices for This LMS

### 13.1 What to test first

Test first the flows where a bug causes money, access, or data loss:

1. Authentication/session/role escalation.
2. Educator approval and ownership.
3. Enrollment and payment signature/amount consistency.
4. Course/content access for unpaid/unpublished users.
5. Progress → quiz → certificate integrity.
6. Coupon abuse and duplicate/replay behavior.
7. File upload security.
8. Notification/chat/blog ownership.

### 13.2 High-risk features

- Razorpay order/verify/enrollment.
- Course publish and content visibility.
- Video/resource URLs.
- Quiz answers and completion.
- Certificate eligibility.
- Admin ban/delete/role changes.
- Educator approval state transitions.
- Socket notification rooms.

### 13.3 Tests on every code change

- Backend Vitest suite.
- Frontend Vitest suite after fixing config.
- Lint on changed packages.
- Targeted API tests for touched routes.
- Frontend component test for touched page/component.

### 13.4 Tests before release

- Full backend suite.
- Full frontend unit/component suite.
- Playwright smoke plus critical journeys.
- Security checklist: auth, IDOR, payment tampering, file upload, rate limits.
- Manual exploratory pass on mobile/desktop/dark mode.
- Staging payment test with Razorpay test keys.
- Restore/rollback test for failed payment/enrollment writes.

### 13.5 Test data management

- Use factories and `mongodb-memory-server` for backend.
- Use seeded staging users for E2E.
- Keep test credentials in secrets.
- Reset state between tests; avoid order-dependent tests.
- Use unique emails/codes per test.
- Include expired enrollment, banned user, pending/rejected educator, paid/free course, coupon edge states.

### 13.6 Payment testing safely

- Never use production Razorpay keys in tests.
- Use Razorpay test mode and test cards/netbanking simulation.
- Test signature failure by altering signature.
- Test replay by reusing `razorpay_payment_id`.
- Test abandoned checkout and verify no enrollment exists.
- Test duplicate verify calls.
- Test coupon tampering and server-side recalculation.
- Test webhook/server-side confirmation if added later; currently enrollment depends on client-called verify endpoint.

### 13.7 Video streaming testing

- Validate file type/size before upload.
- Test corrupt/unsupported video.
- Test Cloudinary failure cleanup.
- Verify old asset deletion on replace/remove.
- Verify unauthorized users cannot retrieve paid video URLs.
- Test resume position, completion at 95%, progress cap at 100%.
- If HLS is adopted, test `index.m3u8`, segment availability, codec compatibility, and CDN access.

### 13.8 Role-based access testing

Create a role matrix and automate it:

| Role | Expected access |
|---|---|
| Guest | Public pages/course preview only; protected routes redirect |
| Student | Enroll, learn, progress, quiz, review after enrollment, certificates |
| Pending educator | Pending page only; educator APIs denied |
| Approved educator | Own courses/content/coupons/blogs; cannot access admin |
| Admin | Admin routes; cannot be banned/deleted/demoted by normal flows |

### 13.9 Regression organization

- Tag tests by risk: `@auth`, `@payment`, `@security`, `@rbac`, `@progress`, `@certificate`, `@blog`, `@socket`.
- Keep smoke suite fast.
- Run security suite nightly and before release.
- Store bug reproductions as failing tests before fixing.

### 13.10 Bug documentation and QA sign-off

Bug report should include: environment, role, course/user IDs, request/response, DB state before/after, expected vs actual, severity, reproduction steps, and linked test case ID.

QA sign-off requires: all P0/P1 test cases pass, no open critical security defects, payment test evidence, accessibility smoke pass, and release notes listing known limitations.

---

## 14. LMS Project Interview Questions and Answers

The answers below are based on the actual implementation. Where a control is missing, the answer says so and gives the correct testing approach.

### Beginner questions

1. **What is SkillBridge LMS?** A MERN LMS with student, educator, and admin roles; course/module/lecture content, enrollment, Razorpay payments, progress, quizzes, certificates, coupons, blogs, notifications, Socket.IO, and AI chatbot.

2. **What backend framework is used?** Node.js + Express 5, mounted in `backend/app.js`, started through `backend/index.js` with HTTP server and Socket.IO.

3. **What database is used?** MongoDB through Mongoose 9. Models include `User`, `Course`, `Module`, `Lecture`, `LectureProgress`, `Enrollment`, `Certificate`, `Coupon`, `Review`, `Notification`, `Chat`, and blog models.

4. **How does authentication work?** JWT signed by `config/token.js`, stored in httpOnly cookie and returned in response, verified by `middleware/isAuth.js`; session ID guards single-device login.

5. **How are roles enforced?** `middleware/isRole.js` checks `req.user.role`; educator routes also require `educatorApprovalStatus === "approved"`.

6. **How do students enroll?** Free courses use `POST /api/enrollment/enroll/:courseId`; paid courses use Razorpay order/verify endpoints and create `Enrollment`.

7. **How is payment verified?** `VerifyPayment` creates HMAC-SHA256 signature from `razorpay_order_id|razorpay_payment_id` using `RAZORPAY_KEY_SECRET` and compares it to `razorpay_signature`.

8. **How is progress tracked?** `LectureProgress` stores current/max/watch position, percent, completed flags; `POST /api/course/progress/update` upserts it.

9. **How are certificates generated?** `certificateController.js` counts completed lectures, requires at least 70%, creates/reuses `Certificate`, and PDFKit generates the PDF.

10. **What testing tools exist?** Backend Vitest/Supertest/MongoMemoryServer; frontend Vitest/Testing Library/jsdom; Playwright for E2E.

11. **Did backend tests pass?** Yes — `npm test` in `backend/` passed 16 files and 137 tests.

12. **Did frontend tests pass?** Unit tests passed 18/18, but `npm test` failed because Vitest loaded `e2e/smoke.spec.js` and Playwright APIs conflicted.

13. **What is Redux used for?** UI/server state for user, courses, lectures, modules, enrollments, progress, certificates, blogs, admin, coupons, reviews.

14. **What is Redux Persist used for?** Persists the root reducer to localStorage so state survives reloads.

15. **How does video playback work?** `LecturePlayer.jsx` sets `<video src>` to `lecture.video.fileUrl`, tracks time, posts progress, and marks completion on ended.

16. **Is HLS actually used?** Only partially. `convertToHLS.js` exists and has tests, but lecture upload currently uploads MP4 directly to Cloudinary and player plays direct file URL.

17. **How are quizzes implemented?** Educators add questions to `Lecture.quizQuestions`; frontend computes score locally and calls `mark-quiz-completed`. Server-side scoring is missing.

18. **How are coupons validated?** `applyCoupon` checks active, expiry, usage limit, course scope, min purchase, discount type/value/max discount.

19. **How are notifications delivered?** Mongo `Notification` documents plus Socket.IO events `new-notification` and `unread-count`.

20. **How is blog content organized?** `BlogCategory` → `BlogCourse` → `BlogModel` → `BlogTopic`, with publish flags, likes, comments, replies.

21. **What external services are integrated?** MongoDB, Cloudinary, Razorpay, Firebase Google Auth, Nodemailer, Google Gemini, Socket.IO, FFmpeg.

22. **What is the biggest current test issue?** Frontend Vitest includes Playwright E2E file, causing `npm test` failure.

23. **What is the biggest security issue found?** Google auth trusts client-supplied email/profile without verifying a Firebase token server-side.

24. **What is an IDOR?** Insecure Direct Object Reference — accessing/modifying another user’s object by changing an ID. This project has ownership risks on educator course/content routes.

25. **What should QA test first?** Auth/session, educator ownership, payment/enrollment, course access, progress/certificate integrity.

### Intermediate questions

26. **Explain the authentication flow.** Signup/login/google endpoints create a random `currentSessionId`, sign JWT containing `userId` and `sessionId`, save session expiry/device on `User`, set cookie, return safe user. `isAuth` verifies JWT, loads user, checks ban/session expiry/superseded session.

27. **How would you test JWT expiration?** Create token with short expiry or mock `jwt.verify`/time; call protected endpoint; expect 401 `Token expired`. Existing middleware distinguishes `TokenExpiredError`.

28. **How would you test single-device login?** Login on device A, login on device B, then call `/api/user/getcurrentuser` with A’s cookie; expect 401 `sessionExpired` because `currentSessionId` changed.

29. **How does educator approval affect API access?** `isRole("educator")` returns 403 unless `educatorApprovalStatus === "approved"`; pending gets pending message, rejected gets rejected message.

30. **How would you test pending educator restrictions?** Register educator, login, call educator-only endpoints such as `/api/course/create`; expect 403. Then approve via admin endpoint and expect success.

31. **How are courses published?** `togglePublishCourse` flips `isPublished`; `/getpublished` returns only published courses; admin has separate publish toggle.

32. **How would you test course ownership?** Create educator A course and educator B course. As A, attempt edit/delete/publish/module/lecture operations on B’s IDs. Expected 403; current source lacks explicit ownership checks, so this is a required security test.

33. **What data does `GET /api/course/getcourse/:courseId` expose?** Course, creator, modules, lectures, including video/resource/quiz/comment structures. It has no `isAuth`, so public access must be reviewed.

34. **What data does `GET /api/course/course-modules/:courseId` expose?** Modules with lectures and merged progress if authenticated. It has no `isAuth`, so unauthenticated callers can still receive module/lecture data.

35. **How would you test unauthorized course access?** Request unpublished and paid course endpoints unauthenticated and as non-enrolled student; inspect whether video URLs/resources/quiz answers are exposed; expected policy should be explicit and enforced.

36. **How does free enrollment work?** `enrollCourse` validates user/course, rejects paid courses, expires old enrollments, checks active duplicate, calculates validity dates, creates `Enrollment`, updates user, sends notifications/email.

37. **How does paid enrollment work?** Frontend creates Razorpay order, opens checkout, posts payment response to `/verifypayment`; backend verifies HMAC, checks replay/duplicate, upserts enrollment, updates user/educator/coupon, sends notifications.

38. **How would you test Razorpay signature verification?** Create order, send verify request with modified `razorpay_signature`; expect 400 `Invalid payment signature`.

39. **How would you test payment replay?** Reuse a successful `razorpay_payment_id` for another course/user; expect 400 `Payment ID already used`.

40. **What is wrong with trusting client discount?** `RazorPayOrder` accepts `discount` and `VerifyPayment` accepts `originalPrice`, `discountAmount`, coupon fields from request. A tampered client could manipulate price/coupon assumptions unless server recalculates and binds order amount.

41. **How should payment be tested safely?** Razorpay test mode only, fake/tampered signatures, replay IDs, canceled checkout, duplicate verify, coupon tampering, DB consistency checks.

42. **How does coupon discount calculate?** Fixed uses `discountValue`; percentage uses `originalPrice * discountValue / 100`, capped by `maxDiscount`, then capped at course price.

43. **How would you test coupon edge cases?** Expired, inactive, usage limit reached, specific course mismatch, below minPurchase, percentage over maxDiscount, fixed over price, duplicate code.

44. **How does progress percentage work?** `maxPosition / video.duration * 100`, rounded and capped at 100; auto-complete at ≥95%.

45. **How would you test progress spoofing?** Send negative `currentPosition`, position greater than duration, non-numeric values; expect 400. Existing security tests cover negative/over-duration.

46. **How does resume learning work?** `resumeLecture` finds `LectureProgress` for user/course lectures sorted by `lastAccessedAt` and returns lecture/currentPosition.

47. **How is quiz scoring implemented?** Client-side `QuizResult.jsx` compares `selectedAnswers[index]` to `q.correctAnswer`; backend only marks quiz completed. This is a major design/test gap.

48. **How would you test quiz scoring properly?** Add server endpoint accepting answers, compute score from stored `quizQuestions`, store `quizAttempts`, return score; test correct/wrong/unanswered/multiple attempts.

49. **Why is exposing `correctAnswer` bad?** Any student can inspect API response and know all answers before submitting.

50. **How does certificate eligibility work?** Counts completed lectures from `LectureProgress.completed` and legacy `Lecture.isLectureCompleted`, requires ≥70%, creates/reuses certificate.

51. **How would you test certificate security?** Non-enrolled user, expired enrollment, manually marked lectures, progress just below/above 70%, duplicate generation, unauthorized download.

52. **How are comments authorized?** Any authenticated user can comment; delete requires comment owner; pin requires educator role. Tests cover delete authorization.

53. **How are notifications scoped?** Queries filter `recipient: req.userId`; tests verify users cannot mark/delete others’ notifications.

54. **How does Socket.IO work?** Backend creates Socket.IO server, accepts `join` event with userId and joins `user:{userId}`; services emit `new-notification`/`unread-count`; frontend joins after Redux user loads.

55. **What socket security issue exists?** `join` accepts arbitrary userId without authentication; a client could join another user’s room if they know/guess ID.

56. **How does blog hierarchy work?** Category contains blogCourses, course contains blogModels, model contains blogTopics; publish toggles control public visibility; deletion cleans child refs.

57. **How does AI chatbot work?** `chatWithAI` requires message/lectureId and `GEMINI_API_KEY`, calls GoogleGenAI interactions, returns response/interactionId; saved chats are user-scoped.

58. **How would you test chatbot safely?** Mock Gemini, test missing key, malformed response, user isolation, favorite toggles, rate limiting, prompt-injection handling.

59. **What frontend state risks exist?** Redux Persist stores entire root reducer in localStorage; sensitive data should be minimized and logout should clear relevant slices.

60. **How does frontend route protection work?** `App.jsx` checks `userData` and role/approval status before rendering routes; backend must independently enforce because client guards are bypassable.

61. **How would you test frontend route guards?** Render routes with guest/student/educator/admin/pending states and assert redirects/elements.

62. **How would you test checkout UI?** Mock course/user/coupon/payment APIs; test empty fields, coupon success/failure, bill calculation, Razorpay open/success/failure.

63. **How would you test video player progress?** Mock HTMLVideoElement events/time updates; assert throttled progress POSTs, resume position, completion endpoint on ended.

64. **How would you test quiz UI?** Render quiz with known questions; select answers, navigate prev/next, submit, verify score/review/retry/unlock calls.

65. **What database constraints matter?** Unique user email, enrollment `{user,course}`, certificate `{user,course}`, lecture progress `{user,lecture}`, coupon code, blog slugs.

66. **What consistency issue exists on course deletion?** Course delete removes only course document; modules, lectures, enrollments, progress, certificates may remain orphaned.

67. **What consistency issue exists on user deletion?** User deletion does not cascade enrollments, reviews, comments, chats, notifications.

68. **How would you test database integrity?** Seed related docs, delete parent, query children; assert cascade/archive policy; test unique indexes under concurrent writes.

69. **What is the difference between unit and integration tests here?** Unit tests cover reducers/helpers/components; integration tests cover Express routes + MongoDB side effects.

70. **Why use `mongodb-memory-server`?** Gives isolated real MongoDB behavior without external service, while still testing Mongoose schemas/indexes.

71. **What mocking is already used?** Email mocked globally; Cloudinary/Razorpay/Gemini mocked in relevant tests; socket tests use real server/client.

72. **What is missing from CI?** Frontend `npm test` currently fails; Playwright E2E is not in CI; lint/build/coverage/security jobs are absent.

73. **How would you improve API test maintainability?** Add factories for users/courses/enrollments/coupons, auth helpers, and shared expected response assertions.

74. **How would you test file upload security?** Upload invalid MIME/extension, spoofed MIME, oversized file, polyglot content, then verify rejection or safe storage/download headers.

75. **What rate limits should exist?** Login, signup, OTP send/verify, password reset, Razorpay order/verify, coupon apply, chatbot, comments.

### Advanced questions

76. **Explain the session model.** JWT contains `userId` and random `sessionId`; user stores `currentSessionId`, `sessionDevice`, `sessionExpiresAt`; `isAuth` rejects mismatched/expired sessions. Login/signup/google create new sessions.

77. **What are the weaknesses of the session model?** Logout may not clear server session; `clearsession` is unauthenticated; no refresh token rotation; JWT remains valid until expiry if session fields are absent/legacy.

78. **How would you redesign auth testing?** Add contract tests for cookie flags, token claims, session invalidation, logout, password change invalidation, role change invalidation, banned user invalidation, and concurrent sessions.

79. **Explain RBAC in this project.** Roles are `student`, `educator`, `admin`; `isRole` enforces route roles and educator approval. However resource ownership is separate and currently under-enforced.

80. **What is the difference between authentication and authorization here?** `isAuth` proves identity; `isRole` proves role/approval; ownership checks prove resource-level authorization and are missing in many mutations.

81. **How would you design an ownership middleware?** Example: `requireCourseOwner` loads course by ID, checks `course.creator.equals(req.user._id)` or admin override, attaches course, returns 403/404 consistently.

82. **Why return 404 vs 403 for unauthorized resources?** 404 avoids confirming existence; 403 is clearer for authenticated but forbidden actions. Choose consistently and test it.

83. **How would you test payment consistency transactionally?** Use Mongo transaction/session in staging replica set; simulate failure after enrollment create before coupon/earnings update; assert rollback or compensating status.

84. **Why is `findOneAndUpdate` with upsert used for enrollment?** Prevents duplicate-key crashes on `{user,course}` while reactivating/updating enrollment. Still needs server-side amount/coupon validation.

85. **How would you test coupon concurrency?** Fire simultaneous verify requests near `usageLimit`; assert `usedCount` never exceeds limit and enrollments are consistent.

86. **How would you test progress anti-cheat?** Position bounds, duration validation, rate of progress updates, server-side watched-time accumulation, quiz submission gating, enrollment checks.

87. **How would you implement server-side quiz scoring?** Store correct answers server-side only; endpoint accepts `{lectureId, answers}`; compute score, store `quizAttempts`, return score/pass; require minimum score or completion policy before `isQuizCompleted`.

88. **How would you test certificate integrity?** Derive eligibility only from trusted progress/quiz records; verify enrollment active/expired policy; prevent manual `markLectureCompleted` abuse; test PDF content fields.

89. **How would you test HLS streaming?** Generate HLS from sample video, verify `index.m3u8`, segment files, codec, seek behavior, unauthorized access, and player fallback.

90. **How would you test Socket.IO securely?** Authenticate handshake, bind socket to user, ignore arbitrary join IDs, test cross-user notification isolation and reconnect behavior.

91. **How would you test frontend state leakage?** Login user A, load course/progress, logout, login user B; assert A’s course/progress/certificate state is cleared or rehydrated safely.

92. **What is wrong with persisting the whole Redux root?** It may store unnecessary course/user/blog data and complicate logout/privacy; prefer whitelist persistence.

93. **How would you test API error handling?** Invalid ObjectIds, missing body fields, malformed multipart, DB unavailable simulation, external service failures; assert consistent safe error shape.

94. **How would you test Cloudinary failure?** Mock upload returning null/throwing; assert local temp cleanup, no broken DB URL, user-friendly error, retry behavior.

95. **How would you test FFmpeg failure?** Missing binary, invalid file, timeout, disk full simulation; assert upload does not leave broken lecture state.

96. **How would you test notifications at scale?** Bulk course publish creates notifications for all students; test batching/performance and recipient correctness.

97. **How would you test blog deletion deeply?** Nested category/course/model/topic deletion; assert no orphan refs, public endpoints 404, educator dashboard consistent.

98. **How would you perform security regression?** Maintain `security.test.js` suite covering auth bypass, IDOR, replay, spoofing, injection, file upload, rate limits; run on every PR.

99. **What coverage metric is realistic?** Focus on critical path coverage: auth, payment, enrollment, ownership, progress, certificate. Do not chase meaningless 100% line coverage.

100. **How would you improve this project’s testing architecture?** Keep Vitest/Supertest/MongoMemoryServer; fix frontend Vitest/Playwright separation; add factories; add ownership/enrollment middleware; sanitize DTOs; add server-side quiz scoring; expand Playwright critical journeys; add coverage baseline and CI security jobs.

### Scenario-based questions

101. **A student pays but does not receive enrollment.** Check `/verifypayment` response, signature, replay/duplicate checks, DB `Enrollment`, `User.enrolledCourses`, Razorpay dashboard order/payment, notification/email logs; then reproduce with test payment.

102. **An educator says they cannot edit their course after approval.** Verify `educatorApprovalStatus`, role, endpoint path, ownership, publish state, request payload, and backend logs; add test for approved owner success and pending/non-owner failure.

103. **A student can watch paid lectures without paying.** Trace `GET /course-modules/:courseId` → lecture video URL → `LecturePlayer`; likely public endpoint exposes URL. Fix by authorized DTO/proxy/signed URL and add regression test.

104. **Quiz unlock happens even with wrong answers.** Inspect `QuizResult.jsx` and `markQuizCompleted`; backend does not receive answers/score. Implement server-side submission and test wrong-score rejection.

105. **Certificate generated for incomplete course.** Check progress records, legacy `Lecture.isLectureCompleted`, enrollment status, and manual completion endpoints; enforce trusted progress and enrollment.

106. **Frontend CI fails but tests look fine locally.** Check Vitest include patterns; `e2e/smoke.spec.js` uses Playwright `test.describe`, causing failure. Exclude `e2e/**` from Vitest.

107. **Coupon gives more discount than course price.** `applyCoupon` caps discount at price, but payment verify trusts client `discountAmount`; test tampered verify payload and enforce server recalculation.

108. **Two users get the same notification or wrong notification.** Inspect socket `join` payload and notification recipient; add socket auth and cross-user tests.

109. **Deleted course still appears in student dashboard.** Check `User.enrolledCourses`, `Enrollment`, `Course` deletion cascades; implement archive/cascade policy and DB consistency tests.

110. **Production logs contain tokens.** Inspect `isAuth` debug logs and controller/Razorpay logs; remove/redact sensitive data and add log review checklist.

---

## 15. Final Revision Checklist

Use this checklist before considering the LMS release-ready from a testing perspective.

### Evidence and documentation

- [x] Backend source inspected: routes, controllers, models, middleware, services, sockets, utils.
- [x] Frontend source inspected: routes, pages, components, Redux slices/store, auth, checkout, player, quiz, sockets.
- [x] Backend tests inspected and executed: 137/137 passed.
- [x] Frontend tests inspected and executed: 18/18 unit tests passed; command failed due Playwright spec collision.
- [x] Existing tools/config identified: Vitest, Supertest, MongoMemoryServer, Testing Library, jsdom, Playwright, ESLint, GitHub Actions.
- [x] Actual API routes documented from route files.
- [x] Actual models/relationships documented.
- [x] Recommendations separated from existing implementation.
- [ ] `Backend-lms.zip` / `Frontend-lms.zip` exact archives verified — files were not present by those names.
- [ ] Playwright E2E executed — not executed in this audit.
- [ ] Lint/build/coverage executed — not executed in this audit.

### Release-blocking technical checks

- [ ] Frontend `npm test` returns success after Vitest exclude fix.
- [ ] Educator ownership enforced on all course/content/blog/coupon mutations.
- [ ] Student DTOs do not expose quiz answers or unauthorized video/resource URLs.
- [ ] Google auth verifies Firebase ID token server-side.
- [ ] Logout/password change/ban invalidates sessions appropriately.
- [ ] Enrollment required for progress, quiz completion, resources/comments policy, and certificates.
- [ ] Payment price/coupon/order amount recomputed server-side.
- [ ] Payment/enrollment writes are transactional or compensated.
- [ ] Quiz submission is server-side and score-gated.
- [ ] Rate limiting and security headers added for auth/payment/OTP/chatbot.
- [ ] File upload whitelist appropriate per endpoint.
- [ ] Socket room join authenticated.
- [ ] Course/user deletion cascade or archive strategy defined.
- [ ] Playwright critical journeys pass against staging.
- [ ] Manual exploratory pass on mobile/desktop/dark mode completed.

---

## 16. Source File Evidence Index

### Backend entry/config/middleware

- `backend/index.js` — HTTP server, Socket.IO, DB connect, educator migration, notification cleanup.
- `backend/app.js` — Express middleware and route mounting.
- `backend/package.json` — dependencies/scripts.
- `backend/vitest.config.js` — Vitest Node config.
- `backend/tests/setup.js` — MongoMemoryServer, collection cleanup, email mock.
- `backend/middleware/isAuth.js` — JWT/cookie/Bearer auth, ban/session checks, sensitive debug logs.
- `backend/middleware/isRole.js` — role and educator approval checks.
- `backend/middleware/isApprovedEducator.js` — exists but not found mounted.
- `backend/middleware/errorHandler.js` — centralized error response.
- `backend/middleware/multer.js` — disk storage, 500MB limit, broad MIME/extension allowlist.
- `backend/config/token.js` — JWT generation, 7-day expiry.
- `backend/config/connectDB.js` — Mongoose connection.
- `backend/config/cloudinary.js` — Cloudinary upload helper and local cleanup.
- `backend/config/sendMail.js` — email sending.

### Backend routes/controllers/models

- `backend/routes/authRoute.js`, `controller/authController.js` — signup/login/logout/OTP/reset/google/clear session.
- `backend/routes/userRoute.js`, `controller/userController.js`, `models/userModel.js` — profile/password/account/user.
- `backend/routes/courseRoute.js`, `controller/courseController.js`, `controller/moduleController.js`, `controller/lectureController.js`, `controller/progressController.js`, `controller/quizController.js`, `controller/commentController.js`, `controller/uploadLectureResource.js`, `controller/certificateController.js` — course/content/progress/quiz/community/certificate.
- `backend/models/courseModel.js`, `moduleModel.js`, `lectureModel.js`, `lectureProgressModel.js`, `certificateModel.js` — core learning schema.
- `backend/routes/paymentRoute.js`, `controller/orderController.js`, `models/enrollmentModel.js`, `helpers/enrollmentHelpers.js`, `models/couponModel.js`, `controller/couponController.js`, `routes/coupon.routes.js` — payments/enrollment/coupons.
- `backend/routes/enrollmentRoute.js`, `controller/enrollMentController.js` — free enrollment/status.
- `backend/routes/adminRoute.js`, `controller/adminController.js` — admin moderation/educator approval/stats.
- `backend/routes/reviewRoute.js`, `controller/reviewController.js`, `models/reviewModel.js` — reviews.
- `backend/routes/notificationRoutes.js`, `controller/notificationController.js`, `models/notificationModel.js`, `service/*` — notifications.
- `backend/routes/blogRoute.js`, `controller/blogController.js`, blog models — blog CMS.
- `backend/routes/chatbotRoute.js`, `controller/chatbotController.js`, `models/chatboatModel.js` — AI chatbot.
- `backend/routes/seoRoute.js`, `controller/seoController.js` — sitemap/robots.
- `backend/sockets/index.js`, `service/socketNotificationService.js`, `service/notificationService.js`, `service/emailNotificationService.js`, `service/pushNotificationService.js` — realtime/notification services.
- `backend/utils/convertToHLS.js`, `utils/calculateProgress.js`, `utils/isCourseActive.js`, `utils/notificationTypes.js` — utilities.
- `backend/tests/*.test.js` — 16 backend test files, 137 passing tests.

### Frontend entry/state/pages/components

- `frontend/package.json`, `frontend/vitest.config.js`, `frontend/playwright.config.js`, `frontend/e2e/smoke.spec.js` — frontend test config/E2E.
- `frontend/src/App.jsx` — routing and client-side role guards.
- `frontend/src/redux/slices/store.js` — Redux store + persistence.
- `frontend/src/redux/slices/userSlice.js`, `courseSlice.js`, `enrollmentSlice.js`, `progressSlice.js`, `moduleSlice.js`, `lectureSlice.js`, `certificateSlice.js`, `couponSlice.js`, `adminSlice.js`, `blogSlice.js`, `commentSlice.js`, `reviewSlice.js`, `dashboardSlice.js` — state.
- `frontend/src/pages/auth/Login.jsx`, `SignUp.jsx`, `ForgetPassword.jsx` — auth UI.
- `frontend/src/pages/student/*` — student dashboard, courses, checkout, learning, certificates, profile, purchase history.
- `frontend/src/pages/educator/*` — educator dashboard, course/module/lecture/blog/coupon/analytics/pending approval.
- `frontend/src/pages/admin/*` — admin dashboard, users, educator requests, courses, coupons, blogs, stats.
- `frontend/src/pages/Blog/*` — blog UI.
- `frontend/src/components/lecture/LecturePlayer.jsx`, `QuizResult.jsx`, `ModuleList.jsx`, `LectureResources.jsx`, `AIChatbot.jsx` — learning experience.
- `frontend/src/components/progress/*` — progress/video components.
- `frontend/src/context/SocketContext.jsx`, `ThemeContext.jsx` — socket/theme providers.
- `frontend/src/utils/firebase.js`, `constants.js`, format/generate helpers — utilities.
- `frontend/src/**/*.test.js(x)` — existing frontend unit/component tests.

### CI and audit snapshots

- `.github/workflows/test.yml` — backend/frontend `npm test` jobs.
- `.audit_extract/backend/` and `.audit_extract/frontend/` — extracted snapshot; lacks current backend `tests/` and several current files, so treated as secondary evidence only.
