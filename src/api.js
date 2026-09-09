// Small fetch wrapper for talking to the backend (Node.js + Express + MongoDB).
// Set VITE_API_URL in a .env file at the project root if your backend isn't on localhost:5000.

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || `Request failed: ${res.status}`);
  }

  return data;
}

export const api = {
  // Auth
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  // Accounts
  getAccounts: () => request('/accounts'),
  createAccount: (account) =>
    request('/accounts', { method: 'POST', body: JSON.stringify(account) }),

  // Students
  getStudents: () => request('/students'),
  createStudent: (student) =>
    request('/students', { method: 'POST', body: JSON.stringify(student) }),
  updateStudent: (id, updates) =>
    request(`/students/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  deleteStudent: (id) => request(`/students/${id}`, { method: 'DELETE' }),

  // Teachers
  getTeachers: () => request('/teachers'),
  createTeacher: (teacher) =>
    request('/teachers', { method: 'POST', body: JSON.stringify(teacher) }),
  updateTeacher: (id, updates) =>
    request(`/teachers/${id}`, { method: 'PATCH', body: JSON.stringify(updates) }),
  deleteTeacher: (id) => request(`/teachers/${id}`, { method: 'DELETE' }),

  // Books / Library
  getBooks: () => request('/books'),
  getBorrowedBooks: () => request('/borrowed-books'),
  borrowBook: (bookId, studentId) =>
    request('/borrowed-books/borrow', { method: 'POST', body: JSON.stringify({ bookId, studentId }) }),
  returnBook: (bookId, studentId) =>
    request('/borrowed-books/return', { method: 'POST', body: JSON.stringify({ bookId, studentId }) }),

  // Notices
  getNotices: () => request('/notices'),
  createNotice: (notice) =>
    request('/notices', { method: 'POST', body: JSON.stringify(notice) }),
  deleteNotice: (id) => request(`/notices/${id}`, { method: 'DELETE' }),

  // Timetable
  getTimetable: () => request('/timetable'),

  // Progress reports
  getProgressReports: () => request('/progress'),
  updateProgressReport: (studentId, data) =>
    request(`/progress/${studentId}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Grades
  getGrades: () => request('/grades'),
  updateGrades: (studentId, subjects) =>
    request(`/grades/${studentId}`, { method: 'PUT', body: JSON.stringify(subjects) }),

  // Messages
  getMessages: () => request('/messages'),
  createMessage: (message) =>
    request('/messages', { method: 'POST', body: JSON.stringify(message) }),
};
