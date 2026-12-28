import { useState, useEffect } from 'react';
import { ShieldCheck, UserPlus, Key, Loader2 } from 'lucide-react';

import LoginPage from './components/LoginPage';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import AdminView from './components/AdminView';
import TeacherView from './components/TeacherView';
import StudentView from './components/StudentView';
import ParentView from './components/ParentView';
import { api } from './api';

const CURRENT_STUDENT_ID = 'STD-1001'; // demo: the student the logged-in Student/Parent portal represents
const SESSION_KEY = 'edupulse_session';

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function App() {
  const savedSession = loadSession();

  const [isAuthenticated, setIsAuthenticated] = useState(!!savedSession);
  const [userRole, setUserRole] = useState(savedSession?.role || null);
  const [userEmail, setUserEmail] = useState(savedSession?.email || '');

  const [viewRole, setViewRole] = useState(savedSession?.role || 'admin');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Data now lives in MongoDB and is loaded from the backend once logged in.
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  const [userAccounts, setUserAccounts] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [books, setBooks] = useState([]);
  const [notices, setNotices] = useState([]);
  const [timetable, setTimetable] = useState([]);

  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [progressReports, setProgressReports] = useState({});
  const [grades, setGrades] = useState({});
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showPayFeeModal, setShowPayFeeModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);

  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeTarget, setNewNoticeTarget] = useState('All Students');
  const [newStudent, setNewStudent] = useState({ name: '', class: '10-A', rollNo: '', parent: '' });

  const [newUserAccount, setNewUserAccount] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Load everything from the backend once the user is authenticated.
  useEffect(() => {
    if (!isAuthenticated) return;

    let cancelled = false;
    setDataLoading(true);
    setDataError('');

    Promise.all([
      api.getAccounts(),
      api.getStudents(),
      api.getTeachers(),
      api.getBooks(),
      api.getNotices(),
      api.getTimetable(),
      api.getBorrowedBooks(),
      api.getProgressReports(),
      api.getGrades(),
      api.getMessages(),
    ])
      .then(([accountsData, studentsData, teachersData, booksData, noticesData, timetableData, borrowedData, progressData, gradesData, messagesData]) => {
        if (cancelled) return;
        setUserAccounts(accountsData);
        setStudents(studentsData);
        setTeachers(teachersData);
        setBooks(booksData);
        setNotices(noticesData);
        setTimetable(timetableData);
        setBorrowedBooks(borrowedData);
        setProgressReports(progressData);
        setGrades(gradesData);
        setMessages(messagesData);
      })
      .catch((err) => {
        if (!cancelled) setDataError(err.message || 'Failed to load data from server');
      })
      .finally(() => {
        if (!cancelled) setDataLoading(false);
      });

    return () => { cancelled = true; };
  }, [isAuthenticated]);

  // Called by LoginPage. Verifies credentials against the backend (MongoDB),
  // and uses the role stored in the account record.
  const handleLogin = async (email, password) => {
    const { account } = await api.login(email, password);
    setUserRole(account.role);
    setViewRole(account.role);
    setUserEmail(account.email);
    setIsAuthenticated(true);
    setActiveTab('overview');
    // Remember the session so a page refresh doesn't log the user out
    localStorage.setItem(SESSION_KEY, JSON.stringify({ role: account.role, email: account.email }));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setViewRole(null);
    setUserEmail('');
    localStorage.removeItem(SESSION_KEY);
  };

  const handleAddNotice = async (e) => {
    e.preventDefault();
    if (!newNoticeTitle) return;
    try {
      const created = await api.createNotice({
        title: newNoticeTitle,
        date: new Date().toISOString().split('T')[0],
        target: newNoticeTarget,
      });
      setNotices([created, ...notices]);
      setNewNoticeTitle('');
      setShowNoticeModal(false);
    } catch (err) {
      alert(`Could not post notice: ${err.message}`);
    }
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newStudent.name) return;
    try {
      const created = await api.createStudent({
        id: `STD-${1000 + students.length + 1}`,
        ...newStudent,
        attendance: 'Present',
        feesPaid: false,
      });
      setStudents([...students, created]);
      setNewStudent({ name: '', class: '10-A', rollNo: '', parent: '' });
      setShowStudentModal(false);
    } catch (err) {
      alert(`Could not add student: ${err.message}`);
    }
  };

  const handleCreateUserAccount = async (e) => {
    e.preventDefault();
    if (!newUserAccount.email || !newUserAccount.password) return;
    try {
      const created = await api.createAccount(newUserAccount);
      setUserAccounts([...userAccounts, created]);
      setNewUserAccount({ name: '', email: '', password: '', role: 'student' });
      setShowUserModal(false);
      alert(`Account created successfully for ${newUserAccount.email}!`);
    } catch (err) {
      alert(`Could not create account: ${err.message}`);
    }
  };

  const handleBorrowBook = async (book) => {
    try {
      const { book: updatedBook } = await api.borrowBook(book.id, CURRENT_STUDENT_ID);
      setBorrowedBooks((prev) => [...prev, { bookId: book.id, title: book.title, dueDate: '30 Days' }]);
      setBooks((prev) => prev.map((b) => (b.id === book.id ? updatedBook : b)));
    } catch (err) {
      alert(`Could not borrow book: ${err.message}`);
    }
  };

  const handleReturnBook = async (bookId) => {
    try {
      const { book: updatedBook } = await api.returnBook(bookId, CURRENT_STUDENT_ID);
      setBorrowedBooks((prev) => prev.filter((b) => b.bookId !== bookId));
      setBooks((prev) => prev.map((b) => (b.id === bookId ? updatedBook : b)));
    } catch (err) {
      alert(`Could not return book: ${err.message}`);
    }
  };

  const toggleAttendance = async (id) => {
    const student = students.find((st) => st.id === id);
    if (!student) return;
    const nextAttendance = student.attendance === 'Present' ? 'Absent' : 'Present';
    try {
      const updated = await api.updateStudent(id, { attendance: nextAttendance });
      setStudents((prev) => prev.map((st) => (st.id === id ? updated : st)));
    } catch (err) {
      alert(`Could not update attendance: ${err.message}`);
    }
  };

  const updateProgressReport = async (id, data) => {
    try {
      await api.updateProgressReport(id, data);
      setProgressReports((prev) => ({ ...prev, [id]: data }));
    } catch (err) {
      alert(`Could not update progress report: ${err.message}`);
    }
  };

  const updateGrades = async (id, subjects) => {
    try {
      await api.updateGrades(id, subjects);
      setGrades((prev) => ({ ...prev, [id]: subjects }));
    } catch (err) {
      alert(`Could not update grades: ${err.message}`);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage) return;
    try {
      const created = await api.createMessage({ sender: 'You', text: newMessage, time: 'Just now', type: 'sent' });
      setMessages([...messages, created]);
      setNewMessage('');
    } catch (err) {
      alert(`Could not send message: ${err.message}`);
    }
  };

  const handlePayFee = async () => {
    try {
      const updated = await api.updateStudent(CURRENT_STUDENT_ID, { feesPaid: true });
      setStudents((prev) => prev.map((st) => (st.id === CURRENT_STUDENT_ID ? updated : st)));
      alert('Fee Payment Successful!');
    } catch (err) {
      alert(`Payment failed: ${err.message}`);
    } finally {
      setShowPayFeeModal(false);
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className={`flex h-screen overflow-hidden ${darkMode ? 'dark bg-slate-950 text-white' : 'bg-emerald-50/50 text-slate-800'}`}>

      {/* SIDEBAR COMPONENT */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        viewRole={viewRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userEmail={userEmail}
        userRole={userRole}
        handleLogout={handleLogout}
      />

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* NAVBAR COMPONENT */}
        <Navbar
          userRole={userRole}
          viewRole={viewRole}
          setViewRole={setViewRole}
          setActiveTab={setActiveTab}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* MAIN ROUTER */}
        <main className="flex-1 overflow-y-auto p-6 bg-emerald-50/30 dark:bg-slate-950">

          {dataLoading && (
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-4">
              <Loader2 size={14} className="animate-spin" />
              <span>Loading data from server...</span>
            </div>
          )}

          {dataError && (
            <div className="mb-4 text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-300 px-3 py-2 rounded-xl">
              Could not reach the backend: {dataError}. Make sure the backend server is running (see backend/README.md).
            </div>
          )}

          {/* RENDER SETTINGS TAB FOR ADMIN */}
          {activeTab === 'settings' && viewRole === 'admin' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold dark:text-white text-slate-800">User Credentials & Settings</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Create & manage Login IDs and Passwords for Teachers, Students & Parents</p>
                </div>
                <button
                  onClick={() => setShowUserModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  <UserPlus size={16} />
                  <span>Create New Account</span>
                </button>
              </div>

              {/* CREDENTIALS TABLE */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-emerald-900/10 dark:bg-emerald-950/40 text-[11px] font-extrabold uppercase text-emerald-900 dark:text-emerald-300">
                      <th className="p-3">User Name</th>
                      <th className="p-3">Login Email / ID</th>
                      <th className="p-3">Password</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-50 dark:divide-slate-800 text-xs">
                    {userAccounts.map(account => (
                      <tr key={account._id || account.id} className="hover:bg-emerald-50/50 dark:hover:bg-slate-800/50 transition-all">
                        <td className="p-3 font-bold">{account.name || 'N/A'}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300 font-medium">{account.email}</td>
                        <td className="p-3 font-mono bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded text-[11px] w-max font-bold text-rose-500">
                          Password is securely stored
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                            account.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' :
                            account.role === 'teacher' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' :
                            account.role === 'student' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' :
                            'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                          }`}>
                            {account.role}
                          </span>
                        </td>
                        <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                          <ShieldCheck size={14} /> Active
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MAIN DASHBOARD VIEWS */}
          {activeTab !== 'settings' && (
            <>
              {viewRole === 'admin' && (
                <AdminView
                  activeTab={activeTab}
                  students={students}
                  setStudents={setStudents}
                  teachers={teachers}
                  setTeachers={setTeachers}
                  notices={notices}
                  setNotices={setNotices}
                  setShowNoticeModal={setShowNoticeModal}
                  setShowStudentModal={setShowStudentModal}
                />
              )}

              {viewRole === 'teacher' && (
                <TeacherView
                  activeTab={activeTab}
                  students={students}
                  grades={grades}
                  setGrades={updateGrades}
                  toggleAttendance={toggleAttendance}
                  progressReports={progressReports}
                  updateProgressReport={updateProgressReport}
                  notices={notices}
                />
              )}

              {viewRole === 'student' && (
                <StudentView
                  activeTab={activeTab}
                  timetable={timetable}
                  books={books}
                  handleBorrowBook={handleBorrowBook}
                  borrowedBooks={borrowedBooks}
                  handleRenewBook={() => {}}
                  handleReturnBook={handleReturnBook}
                  studentReport={progressReports[CURRENT_STUDENT_ID]}
                />
              )}

              {viewRole === 'parent' && (
                <ParentView
                  activeTab={activeTab}
                  messages={messages}
                  newMessage={newMessage}
                  setNewMessage={setNewMessage}
                  handleSendMessage={handleSendMessage}
                  setShowPayFeeModal={setShowPayFeeModal}
                />
              )}
            </>
          )}

        </main>
      </div>

      {/* CREATE NEW USER ACCOUNT MODAL */}
      {showUserModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleCreateUserAccount} className="bg-emerald-900 text-white rounded-2xl p-6 w-full max-w-md space-y-4 border border-emerald-700 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-emerald-800 pb-3">
              <Key className="text-rose-400" size={20} />
              <h3 className="font-bold text-base text-emerald-100">Create Login Credentials</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-emerald-200 uppercase">Account Role</label>
                <select
                  value={newUserAccount.role}
                  onChange={e => setNewUserAccount({ ...newUserAccount, role: e.target.value })}
                  className="w-full mt-1 p-2.5 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="parent">Parent</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-emerald-200 uppercase">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={newUserAccount.name}
                  onChange={e => setNewUserAccount({ ...newUserAccount, name: e.target.value })}
                  className="w-full mt-1 p-2.5 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-emerald-200 uppercase">Login Email / Username</label>
                <input
                  type="email"
                  placeholder="e.g. rahul@edupulse.com"
                  value={newUserAccount.email}
                  onChange={e => setNewUserAccount({ ...newUserAccount, email: e.target.value })}
                  className="w-full mt-1 p-2.5 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-emerald-200 uppercase">Password</label>
                <input
                  type="text"
                  placeholder="Set Password"
                  value={newUserAccount.password}
                  onChange={e => setNewUserAccount({ ...newUserAccount, password: e.target.value })}
                  className="w-full mt-1 p-2.5 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
                  required
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                type="button"
                onClick={() => setShowUserModal(false)}
                className="px-4 py-2 text-xs text-rose-300 hover:text-rose-100 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODALS */}
      {showNoticeModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAddNotice} className="bg-emerald-900 text-white rounded-2xl p-5 w-full max-w-sm space-y-3 border border-emerald-700 shadow-2xl">
            <h3 className="font-bold text-sm text-emerald-100">Post New Notice</h3>
            <input
              type="text"
              placeholder="Notice Title"
              value={newNoticeTitle}
              onChange={e => setNewNoticeTitle(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
              required
            />
            <select
              value={newNoticeTarget}
              onChange={e => setNewNoticeTarget(e.target.value)}
              className="w-full p-2 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
            >
              <option value="All Students">All Students</option>
              <option value="Parents">Parents Only</option>
            </select>
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setShowNoticeModal(false)} className="px-3 py-1.5 text-xs text-rose-300 hover:text-rose-100">Cancel</button>
              <button type="submit" className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl">Publish</button>
            </div>
          </form>
        </div>
      )}

      {showStudentModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAddStudent} className="bg-emerald-900 text-white rounded-2xl p-5 w-full max-w-sm space-y-3 border border-emerald-700 shadow-2xl">
            <h3 className="font-bold text-sm text-emerald-100">Add New Student</h3>
            <input
              type="text"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={e => setNewStudent({...newStudent, name: e.target.value})}
              className="w-full p-2 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
              required
            />
            <input
              type="text"
              placeholder="Roll No"
              value={newStudent.rollNo}
              onChange={e => setNewStudent({...newStudent, rollNo: e.target.value})}
              className="w-full p-2 text-xs rounded-xl border border-emerald-700 bg-emerald-950 text-white outline-none"
              required
            />
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setShowStudentModal(false)} className="px-3 py-1.5 text-xs text-rose-300 hover:text-rose-100">Cancel</button>
              <button type="submit" className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl">Save</button>
            </div>
          </form>
        </div>
      )}

      {showPayFeeModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-emerald-900 text-white rounded-2xl p-5 w-full max-w-sm space-y-3 border border-emerald-700 shadow-2xl">
            <h3 className="font-bold text-sm text-emerald-100">Pay School Fees</h3>
            <p className="text-xs text-rose-300 font-bold">Amount Due: ₹12,500</p>
            <div className="flex gap-2 justify-end">
              <button type="button" onClick={() => setShowPayFeeModal(false)} className="px-3 py-1.5 text-xs text-rose-300 hover:text-rose-100">Cancel</button>
              <button type="button" onClick={handlePayFee} className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl">Pay Now</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
