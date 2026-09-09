# EduPulse School Management — Frontend + Backend

This zip contains your original React (Vite) frontend **plus a new
Node.js + Express + MongoDB backend** wired into it.

## Quick Start

**1. Backend:**
```bash
cd backend
npm install
cp .env.example .env       # edit MONGODB_URI if your Mongo isn't local
npm run seed                # loads demo accounts/students/etc.
npm run dev                 # http://localhost:5000
```

**2. Frontend (separate terminal, from project root):**
```bash
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

**Demo logins** (after `npm run seed`):
- admin@edupulse.com / admin
- teacher@edupulse.com / teacher
- student@edupulse.com / student
- parent@edupulse.com / parent

See `backend/README.md` for full API details and a note on which parts of
the UI are now backed by MongoDB vs. which still use local demo data.

## What changed from your upload
- Added `backend/` — full Express + MongoDB REST API
- `src/api.js` — new file, talks to the backend
- `src/components/LoginPage.jsx` — now authenticates against the backend
- `src/App.jsx` — loads/saves students, teachers, notices, accounts, library,
  progress reports, grades, and messages via the backend
- `src/components/StudentSection.jsx`, `FacultySection.jsx` — add/edit/delete
  now persist to MongoDB
- `src/components/TeacherView.jsx` — attendance & gradebook now read/write
  real student + grade data from the backend instead of a separate hardcoded
  mock list
- `src/components/BulkStudentUpload.jsx` — **added**; this file was imported
  by `AdminView.jsx` but missing from your upload, which would have crashed
  the build
