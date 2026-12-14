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
