# 🎓 SkillBridge LMS

> **A full-stack Learning Management System** — courses, live lectures, quizzes, payments, certificates, blogs, AI chatbot, and real-time notifications. Built for students, educators, and admins.

![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![React](https://img.shields.io/badge/React-Vite-61DAFB?logo=react&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--time-010101?logo=socket.io&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-Payments-0B4FFF?logo=razorpay&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue)

---

## ✨ Highlights

| Area | What it does |
|------|--------------|
| 🔐 **Auth & Roles** | JWT auth with **Student / Educator / Admin** roles, cookies, bcrypt hashing, Firebase integration |
| 📚 **Course Engine** | Courses → Modules → Lectures, HLS video streaming, lecture resources (PDFs/files), comments with replies/likes/pins |
| 🧠 **Learning Tools** | Quizzes per lecture, progress tracking, lecture completion, HLS video player |
| 💳 **Payments** | Razorpay checkout, coupons/discounts, orders, subscriptions, purchase history |
| 🏆 **Certificates** | Auto-generated PDF certificates on course completion (pdfkit) |
| 🔔 **Real-time** | Socket.IO notifications, live events, in-app notification center |
| 🤖 **AI Chatbot** | Gemini-powered chatbot for learners (`@google/genai`) |
| 📝 **Blog CMS** | Blog categories, models, topics, courses — full content system |
| 📧 **Email** | Nodemailer transactional emails (welcome, course alerts, etc.) |
| ☁️ **Media** | Cloudinary storage + ffmpeg transcoding to HLS for video lectures |
| ⚙️ **Admin Panel** | Full admin dashboard: users, courses, orders, coupons, reviews, SEO controls |

---

## 🏗️ Tech Stack

### Backend (`backend/`)
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express 5
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcryptjs + cookie-parser
- **Real-time:** Socket.IO
- **Payments:** Razorpay
- **Media:** Cloudinary, multer, fluent-ffmpeg (HLS), hls.js
- **Email:** Nodemailer
- **AI:** `@google/genai` (Gemini chatbot)
- **Testing:** Vitest + Supertest + mongodb-memory-server

### Frontend (`frontend/`)
- **Framework:** React 18 + Vite
- **State:** Redux Toolkit + TanStack React Query
- **Styling:** Tailwind CSS + custom CSS
- **Animations:** Framer Motion, GSAP, tsparticles
- **Icons:** lucide-react, react-icons
- **Auth:** Firebase
- **PDF/Export:** jsPDF, html2canvas, pdfkit
- **Testing:** Vitest + Playwright (e2e)
- **SEO:** react-helmet-async + custom SEO routes

---

## 📁 Project Structure

```
SkillBridge-LMS/
├── backend/                     # Express REST API + Socket.IO server
│   ├── config/                  # DB, Cloudinary, mail, tokens, admin setup
│   ├── controller/              # Business logic (21 controllers)
│   ├── models/                  # Mongoose schemas (User, Course, Lecture…)
│   ├── routes/                  # REST endpoints
│   ├── middleware/              # Auth, role guards, validation
│   ├── sockets/                 # Socket.IO handlers
│   ├── helpers/                 # Enrollment & notification helpers
│   ├── scripts/                 # Demo users, migrations
│   ├── tests/                   # Vitest API tests
│   └── uploads/                 # Local file storage
│
├── frontend/                    # React SPA
│   └── src/
│       ├── pages/               # auth, home, course-learning, student,
│       │                        # educator, admin, Blog
│       ├── components/          # Reusable UI
│       ├── redux/               # Slices & store
│       ├── customHooks/ hooks/ context/
│       └── utils/ helper/
│
├── Doc/                         # Feature-wise documentation
├── LMS_TECHNICAL_DOCUMENTATION/ # Audits & system workflow docs
└── *.md                         # Testing & interview guides
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- Cloudinary account, Razorpay keys, Firebase project, Gemini API key *(optional for full features)*

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your keys (see table below)
npm run dev            # nodemon — API on http://localhost:8000
```

```bash
npm run seed:demo      # optional: create demo users
npm test               # vitest suite
npm run lint
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env-example.example .env   # fill in your keys
npm run dev            # Vite dev server
```

```bash
npm run build          # production build
npm run test:e2e       # Playwright e2e tests
```

---

## 🔑 Environment Variables

### `backend/.env`

| Variable | Purpose |
|----------|---------|
| `PORT` | Server port (default `8000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Token signing secret |
| `FRONTEND_URL` | CORS / email redirect base |
| `CLOUDINARY_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Media storage |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Payment gateway |
| `ADMIN_EMAIL`, `USER_EMAIL`, `USER_PASSWORD` | SMTP credentials |
| `GEMINI_API_KEY` | AI chatbot |

### `frontend/.env`

| Variable | Purpose |
|----------|---------|
| `VITE_SERVER_URL` | Backend API base URL |
| `VITE_RAZORPAY_KEY_ID` | Razorpay checkout key |
| `VITE_FIREBASE_*` | Firebase web app config |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics *(optional)* |

---

## 🔄 How It Works — Feature Deep Dive

### 1. 🔐 Authentication & Role System
- User registers/logs in → backend verifies credentials with **bcryptjs**, issues **JWT** tokens stored in **httpOnly cookies**
- Every request passes through middleware that decodes the JWT and attaches `req.user` with role: `student | educator | admin`
- Route-level guards restrict access — e.g. only educators can create courses, only admins can manage users/coupons
- **Firebase** is used on the frontend for additional auth flows (Google sign-in etc.)

### 2. 📚 Course Creation → Publishing Flow (Educator)
```
Educator creates Course → adds Modules → adds Lectures (video/PDF/resources)
        ↓
Video uploaded via multer → sent to Cloudinary → ffmpeg transcodes to HLS
        ↓
Course status: draft → published → visible to students in catalog + search
```
- Courses have **modules** (sections) containing **lectures** (videos, notes, resources)
- Educators can attach **quizzes** to lectures — questions, options, correct answers
- Reviews/ratings system lets students rate courses; educator sees feedback in dashboard

### 3. 🛒 Enrollment & Payment Flow (Student)
```
Student picks course → Razorpay checkout (or free enroll / coupon code)
        ↓
Razorpay creates order → payment → signature verification on backend
        ↓
Enrollment record created (with validity/expiry) → Socket.IO notification fired
        ↓
Student dashboard unlocks course content
```
- **Coupons** apply discounts before checkout; **subscriptions** handled separately
- Enrollment expiry tracked — expired access is blocked by middleware
- Full **purchase history** + order records stored in MongoDB

### 4. 🎥 Video Streaming Pipeline
- Lecture videos upload to **Cloudinary** → **ffmpeg** generates **HLS** segments (adaptive streaming)
- Frontend uses **hls.js** for smooth playback with quality switching
- Extra resources (PDFs, ZIPs, docs) stored and served via `/uploads` + Cloudinary

### 5. 📈 Progress Tracking Engine
- Every lecture completion, quiz attempt, and resource view writes to `LectureProgress` model
- Progress % calculated per course → shown as progress bars in student dashboard
- **Quiz completion** gates: some lectures may require quiz pass to mark complete
- On **100% completion** → certificate generation triggers automatically

### 6. 🏆 Certificate System
- `pdfkit` generates a **branded PDF certificate** with student name, course, completion date
- Certificate stored (Cloudinary/disk), downloadable from student dashboard
- Certificate record kept in DB → verifiable, admin can revoke if needed

### 7. 💬 Comments, Quizzes & Engagement
- Students comment on lectures → threaded **replies**, **likes**, **pinned comments** by educator
- Quizzes evaluated server-side; attempts & scores saved per student
- **Search** across courses/blogs via `searchController`

### 8. 🔔 Real-time Notification System
- **Socket.IO** server in `sockets/` pushes instant events to connected clients
- Triggers: enrollment success, new lecture published, certificate issued, admin announcements, payment events
- Notifications persisted in DB → notification center in UI shows unread count + history
- **Nodemailer** sends email notifications in parallel for critical events

### 9. 🤖 AI Chatbot (Gemini)
- `chatbotController` calls **Google Gemini API** (`@google/genai`)
- Chat history model stores conversations per user
- Helps students with course-related queries inside the app

### 10. 📝 Blog CMS
- Separate content engine: **categories → models → topics → blogs**
- Admin/educator can publish SEO-friendly articles; `seoController` manages meta/OG tags for better ranking
- `react-helmet-async` on frontend renders dynamic `<head>` per page

### 11. 🛡️ Admin Control Center
- Admin panel covers: user management (roles, ban), course moderation, orders/refunds view, coupon creation, blog CMS, SEO settings, platform analytics
- `adminController` + `migrateProgress.js`, `createDemoUsers.js` scripts for ops tasks

---

## 🔌 API Overview

REST API with role-protected routes:

- `POST /api/auth/*` — register, login, refresh, profile
- `GET/POST/PUT/DELETE /api/courses` — course CRUD (educator/admin)
- `POST /api/enrollments` — enroll, track validity
- `GET/POST /api/lectures/*` — lectures, progress, comments, quizzes
- `POST /api/payments/*` — Razorpay order, verify, coupons
- `GET /api/certificates/*` — generate/download PDF certificate
- `GET /api/blogs/*` — blog categories, models, topics
- `GET /api/notifications` + Socket.IO events — real-time alerts
- `/api/admin/*` — admin management endpoints

> 💡 See `Doc/` folder for detailed per-feature API docs (`BLOG_API_README.md`, `EMAIL_NOTIFICATION_README.md`, etc.).

---

## 🧪 Testing & Quality

- **Backend:** Vitest + Supertest against in-memory MongoDB (`mongodb-memory-server`)
- **Frontend:** Vitest unit tests + Playwright e2e suite
- **Linting:** ESLint (flat config) on both apps
- 📖 Deep testing/interview guides: `LMS_PROJECT_TESTING_AND_INTERVIEW_GUIDE.md`, `SOFTWARE_TESTING_COMPLETE_GUIDE.md`, `TESTING_AUDIT.md`

---

## 📚 Documentation

| Doc | Contents |
|-----|----------|
| `Doc/` | Feature docs — admin, educator, student, blog, SEO, notifications |
| `LMS_TECHNICAL_DOCUMENTATION/` | Backend/frontend audits, complete system workflow, feature guide |
| `backend/README.md` · `frontend/README.md` | Module-level READMEs |

---

## 👥 Roles & Workflow

- **👨‍🎓 Student** — browse courses, enroll, watch lectures, take quizzes, track progress, earn certificates
- **👩‍🏫 Educator** — create courses/modules/lectures, upload videos (auto-transcoded to HLS), manage quizzes & reviews
- **🛡️ Admin** — users, orders, coupons, blogs, SEO, analytics, platform settings

---

## 🤝 Contributing

1. Fork the repo & create a feature branch
2. Follow existing code style (`npm run lint` must pass)
3. Add/adjust tests for new endpoints or components
4. Open a PR with a clear description

---

## 📄 License

ISC © SkillBridge-LMS
