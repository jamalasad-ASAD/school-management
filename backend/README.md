# EduPulse Backend (Node.js + Express + MongoDB)

Simple REST API for the EduPulse School Management frontend. No JWT/password
hashing (kept simple, as requested) — passwords are compared as plain text.
For real production use, add bcrypt + JWT later.

## Setup

```bash
cd backend
npm install
cp .env.example .env      # edit MONGODB_URI if needed
npm run seed               # populates demo data (accounts, students, etc.)
npm run dev                 # starts server on http://localhost:5000
```

You need MongoDB running — either locally (`mongodb://127.0.0.1:27017`) or a
free MongoDB Atlas cluster (paste its connection string into `.env`).

## Demo logins (after running `npm run seed`)

| Role    | Email                  | Password |
|---------|------------------------|----------|
| Admin   | admin@edupulse.com     | admin    |
| Teacher | teacher@edupulse.com   | teacher  |
| Student | student@edupulse.com   | student  |
| Parent  | parent@edupulse.com    | parent   |

## API Overview

- `POST /api/auth/login` — `{ email, password }`
- `GET/POST/PUT/DELETE /api/accounts`
- `GET/POST/PATCH/DELETE /api/students` (lookup by `id`, e.g. `STD-1001`)
- `GET/POST/PATCH/DELETE /api/teachers`
- `GET/POST/PATCH/DELETE /api/books`
- `GET/POST/PUT/DELETE /api/notices`
- `GET /api/timetable`
- `GET /api/borrowed-books`, `POST /api/borrowed-books/borrow`, `POST /api/borrowed-books/return`
- `GET /api/progress`, `PUT /api/progress/:studentId`
- `GET /api/grades`, `PUT /api/grades/:studentId`
- `GET/POST /api/messages`

## Frontend setup

In the project root:
```bash
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```
Run the backend (above) at the same time.

## ⚠️ Important note on scope

The React app you uploaded had a lot of **hardcoded demo data living inside
individual components**, separate from the top-level state in `App.jsx`
(e.g. `teacherProfile` + weekly timetable inside `TeacherView.jsx`,
`studentProfile` inside `StudentView.jsx`, `feeDetails` inside
`ParentView.jsx`, and a separate mock transaction list inside
`AccountsSection.jsx`). Those were not connected to props even before this
change, so this backend work wires up **everything that was already flowing
through `App.jsx` as props**: login, students, teachers, notices, user
accounts, library borrow/return, attendance, progress reports, grades, and
messages. The component-local demo data mentioned above will need a follow-up
pass if you also want those screens backed by the database — happy to do
that next if you'd like.

Also: `AdminView.jsx` imported a `BulkStudentUpload` component that didn't
exist in the uploaded project (this would have crashed the build). It's been
added at `src/components/BulkStudentUpload.jsx` as a simple CSV-paste bulk
uploader wired to the new `/api/students` endpoint.
