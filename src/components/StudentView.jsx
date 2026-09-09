import { useState } from 'react';
import { 
  BookOpen, 
  RefreshCw, 
  CheckCircle, 
  Clock, 
  Calendar, 
  Bell, 
  Award, 
  CheckCircle2, 
  Edit3, 
  X, 
  Camera, 
  Phone, 
  Mail, 
  IdCard,
  PieChart,
  AlertTriangle,
  DollarSign
} from 'lucide-react';

export default function StudentView({ 
  activeTab, 
  timetable = [], 
  books = [], 
  handleBorrowBook, 
  borrowedBooks = [], 
  handleRenewBook, 
  handleReturnBook,
  studentReport,
  notices = [] 
}) {
  // Profile State
  const [studentProfile, setStudentProfile] = useState({
    name: 'Aarav Sharma',
    studentId: 'STU-2024-001',
    className: '10 - A',
    rollNo: '01',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@school.edu',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
    idCardUrl: ''
  });

  // Dynamic Current Month Name
  const currentMonthName = new Date().toLocaleString('en-US', { month: 'long' });

  // Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({ ...studentProfile });

  // Open Modal & Set Current Profile Data
  const handleOpenEditModal = () => {
    setFormData({ ...studentProfile });
    setIsEditModalOpen(true);
  };

  // Profile Save Handler
  const handleSaveProfile = (e) => {
    e.preventDefault();
    setStudentProfile({ ...formData });
    setIsEditModalOpen(false);
  };

  // Image File Upload Helper with Revoke Object URL Cleanup
  const handleImageUpload = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      if (formData[field] && formData[field].startsWith('blob:')) {
        URL.revokeObjectURL(formData[field]);
      }
      const imageUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, [field]: imageUrl }));
    }
  };

  // Filter Notices for Students & Everyone
  const studentNotices = notices.filter(
    (notice) => notice.targetAudience === 'All' || notice.targetAudience === 'Students'
  );

  // Weekly Attendance Data (7 Days Full Week)
  const weeklyAttendance = [
    { day: 'Mon', status: 'present' },
    { day: 'Tue', status: 'present' },
    { day: 'Wed', status: 'present' },
    { day: 'Thu', status: 'absent' },
    { day: 'Fri', status: 'present' },
    { day: 'Sat', status: 'holiday' },
    { day: 'Sun', status: 'holiday' },
  ];

  const monthlyAttendancePercent = 90;

  // Overdue / Late Fine Helper Calculation
  const finePerDay = 5; // Fine rate per day (₹5)
  
  const overdueBooks = borrowedBooks.map(book => {
    const dueDate = new Date(book.dueDate);
    const today = new Date();
    const diffTime = today - dueDate;
    const daysLate = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    return {
      ...book,
      daysLate: daysLate > 0 ? daysLate : 0,
      fineAmount: daysLate > 0 ? daysLate * finePerDay : 0
    };
  }).filter(book => book.daysLate > 0);

  const totalFine = overdueBooks.reduce((acc, curr) => acc + curr.fineAmount, 0);

  return (
    <div className="space-y-6">
      
      {/* PROFILE, PERFORMANCE & ATTENDANCE SECTION */}
      {(activeTab === 'overview' || activeTab === 'profile' || !activeTab) && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* 1. LEFT CARD: STUDENT PROFILE */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center justify-between relative group">
            
            <button
              onClick={handleOpenEditModal}
              className="absolute top-4 right-4 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white dark:bg-emerald-950/40 dark:hover:bg-emerald-600 dark:text-emerald-400 dark:hover:text-white rounded-xl transition-all flex items-center gap-1.5 text-xs font-extrabold border border-emerald-200 dark:border-emerald-800/60 shadow-sm"
              title="Edit Profile"
            >
              <Edit3 size={14} />
              <span>Edit</span>
            </button>

            <div className="w-full flex flex-col items-center">
              <div className="relative mb-3 mt-2">
                <img 
                  src={studentProfile.avatarUrl} 
                  alt={studentProfile.name} 
                  className="w-20 h-20 rounded-full object-cover border-4 border-emerald-500/20 shadow-md"
                />
                <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" title="Active Student"></span>
              </div>

              <h2 className="text-lg font-black text-slate-800 dark:text-white">{studentProfile.name}</h2>
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">ID: #{studentProfile.studentId}</p>

              <div className="grid grid-cols-2 gap-2 w-full mt-4 text-left text-xs">
                <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Class & Sec</span>
                  <span className="font-extrabold text-slate-700 dark:text-slate-200">{studentProfile.className}</span>
                </div>
                <div className="p-2 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-slate-400 block uppercase font-bold">Roll No</span>
                  <span className="font-extrabold text-slate-700 dark:text-slate-200">{studentProfile.rollNo}</span>
                </div>
              </div>

              <div className="w-full mt-3 space-y-1.5 text-left text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/30 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 truncate">
                  <Phone size={12} className="text-slate-400 flex-shrink-0" />
                  <span className="truncate">{studentProfile.phone}</span>
                </div>
                <div className="flex items-center gap-2 truncate">
                  <Mail size={12} className="text-slate-400 flex-shrink-0" />
                  <span className="truncate">{studentProfile.email}</span>
                </div>
              </div>
            </div>

            <div className="w-full pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-400 flex items-center justify-between font-medium">
              <span>Academic Year</span>
              <span className="font-bold text-slate-600 dark:text-slate-300">2024 - 2025</span>
            </div>
          </div>

          {/* 2. MIDDLE CARD: OVERALL PERFORMANCE REPORT */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
            
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Award className="text-emerald-600" size={20} />
                <h3 className="font-extrabold text-base text-slate-800 dark:text-white">Overall Performance Report</h3>
              </div>
              <span className="text-[10px] font-bold uppercase px-2.5 py-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-center gap-1">
                <CheckCircle2 size={12} /> Excellent Standing
              </span>
            </div>

            {/* Performance Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="p-3.5 bg-emerald-50/40 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-900/40 flex flex-col justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Teacher Grade</span>
                <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-2">
                  {studentReport?.grade || 'A+'}
                </p>
                <span className="text-[10px] text-slate-400 mt-1">Top 5% of Class</span>
              </div>

              <div className="p-3.5 bg-emerald-50/50 dark:bg-emerald-950/30 rounded-xl border border-emerald-100 dark:border-emerald-900/50 flex flex-col justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Attendance</span>
                <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-2">
                  {studentReport?.attendance || '95%'}
                </p>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: studentReport?.attendance || '95%' }}></div>
                </div>
              </div>

              <div className="p-3.5 bg-purple-50/50 dark:bg-purple-950/30 rounded-xl border border-purple-100 dark:border-purple-900/50 flex flex-col justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Assignments</span>
                <p className="text-2xl font-black text-purple-600 dark:text-purple-400 mt-2">
                  18 / 20
                </p>
                <span className="text-[10px] text-slate-400 mt-1">90% Completion Rate</span>
              </div>
            </div>

            {/* Remarks Section */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
              <span className="font-bold text-slate-500 dark:text-slate-400 block mb-0.5">Class Teacher Remarks:</span>
              <p className="font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
                "{studentReport?.remarks || 'Consistently performs well in class assessments. Excellent logical and analytical skills in Mathematics.'}"
              </p>
            </div>

          </div>

          {/* 3. RIGHT CARD: MONTHLY & WEEKLY ATTENDANCE CHART CARD */}
          <div className="lg:col-span-1 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-5">
            
            {/* Header with Dynamic Month Name */}
            <div className="flex items-center justify-between border-b pb-2.5 dark:border-slate-800">
              <h3 className="font-extrabold text-xs text-slate-800 dark:text-white flex items-center gap-1.5">
                <PieChart size={16} className="text-emerald-600" /> Attendance Overview
              </h3>
              <span className="text-[10px] text-slate-400 font-bold capitalize">{currentMonthName}</span>
            </div>

            {/* Circular Attendance Progress */}
            <div className="flex flex-col items-center justify-center relative py-1">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path
                    className="text-slate-100 dark:text-slate-800"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Progress Circle */}
                  <path
                    className="text-emerald-500 transition-all duration-1000 ease-out"
                    strokeDasharray={`${monthlyAttendancePercent}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                {/* Center Percentage Display */}
                <div className="absolute flex flex-col items-center">
                  <span className="text-xl font-black text-slate-800 dark:text-white">{monthlyAttendancePercent}%</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Monthly</span>
                </div>
              </div>
            </div>

            {/* Weekly Attendance Indicator (7 Days Single Row Layout) */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[11px] font-extrabold text-slate-700 dark:text-slate-300">Weekly Status</span>
                <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400">4/5 Days Present</span>
              </div>
              
              <div className="grid grid-cols-7 gap-1 text-center">
                {weeklyAttendance.map((item, index) => (
                  <div key={index} className="flex flex-col items-center gap-1">
                    <div 
                      className={`w-full py-1.5 rounded-lg text-[9px] font-black transition-all ${
                        item.status === 'present' 
                          ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20' 
                          : item.status === 'absent' 
                          ? 'bg-rose-500 text-white' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                      }`}
                      title={`${item.day}: ${item.status}`}
                    >
                      {item.status === 'present' ? 'P' : item.status === 'absent' ? 'A' : 'H'}
                    </div>
                    <span className="text-[8px] font-extrabold text-slate-400 truncate w-full">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TIMETABLE SECTION */}
      {(activeTab === 'timetable' || activeTab === 'overview' || !activeTab) && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-white flex items-center gap-2">
              <Calendar size={18} className="text-emerald-600" /> Weekly Class Timetable
            </h3>
            <span className="text-xs text-slate-400 font-medium">Class {studentProfile.className}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-400 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3 text-left rounded-l-xl">Day</th>
                  <th className="p-3">Period 1 (09:00 AM)</th>
                  <th className="p-3">Period 2 (10:00 AM)</th>
                  <th className="p-3">Period 3 (11:30 AM)</th>
                  <th className="p-3 rounded-r-xl">Period 4 (01:00 PM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                {timetable.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td className="p-3 font-extrabold text-left text-emerald-600 dark:text-emerald-400">{row.day}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{row.p1}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{row.p2}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{row.p3}</td>
                    <td className="p-3 text-slate-700 dark:text-slate-300">{row.p4}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* NOTICE BOARD SECTION */}
      {(activeTab === 'notices' || activeTab === 'overview' || !activeTab) && (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b pb-3 dark:border-slate-800">
            <Bell size={18} className="text-rose-500" />
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-white">Notice Board & Announcements</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {studentNotices.length > 0 ? (
              studentNotices.map((notice) => (
                <div key={notice.id} className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-xs text-slate-800 dark:text-white">{notice.title}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 font-bold">
                      {notice.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{notice.description}</p>
                  <p className="text-[10px] text-slate-400 font-medium pt-1 border-t border-slate-100 dark:border-slate-800">{notice.date}</p>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-2 col-span-full">No active notices found for students.</p>
            )}
          </div>
        </div>
      )}

      {/* DIGITAL LIBRARY TAB */}
      {activeTab === 'library' && (
        <div className="space-y-6">

          {/* OVERDUE FINE TRACKER CARD */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-rose-200 dark:border-rose-900/50 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3 dark:border-slate-800">
              <h3 className="font-extrabold text-sm flex items-center gap-2 text-rose-600 dark:text-rose-400">
                <AlertTriangle size={18} /> Late Return & Fine Status
              </h3>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Rate: <span className="text-rose-600 dark:text-rose-400">₹{finePerDay}/day</span>
              </span>
            </div>

            {overdueBooks.length === 0 ? (
              <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold">
                  <CheckCircle size={16} /> No overdue books. You have zero pending fines!
                </div>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">₹0 Fine</span>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 rounded-xl border border-rose-200 dark:border-rose-900/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400">Overdue Books</span>
                      <p className="text-xl font-black text-rose-600 dark:text-rose-400">{overdueBooks.length} Book(s)</p>
                    </div>
                    <AlertTriangle className="text-rose-500 opacity-80" size={24} />
                  </div>

                  <div className="p-3.5 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400">Max Delay</span>
                      <p className="text-xl font-black text-amber-600 dark:text-amber-400">
                        {Math.max(...overdueBooks.map(b => b.daysLate))} Days Late
                      </p>
                    </div>
                    <Clock className="text-amber-500 opacity-80" size={24} />
                  </div>

                  <div className="p-3.5 bg-rose-100/70 dark:bg-rose-900/40 rounded-xl border border-rose-300 dark:border-rose-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">Total Pending Fine</span>
                      <p className="text-2xl font-black text-rose-700 dark:text-rose-300">₹{totalFine}</p>
                    </div>
                    <DollarSign className="text-rose-600 dark:text-rose-300" size={28} />
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300 block">Detailed Overdue Breakdown:</span>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 border rounded-xl overflow-hidden border-slate-200 dark:border-slate-800">
                    {overdueBooks.map((bk) => (
                      <div key={bk.bookId} className="p-3 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white">{bk.title}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">Due Date: <b className="text-slate-600 dark:text-slate-300">{bk.dueDate}</b></p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block">{bk.daysLate} Days Late</span>
                          <span className="text-[11px] font-black text-slate-700 dark:text-slate-200">Fine: ₹{bk.fineAmount}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <BookOpen size={18} /> My Issued Books ({borrowedBooks.length})
            </h3>
            
            {borrowedBooks.length === 0 ? (
              <p className="text-xs text-slate-400 py-3">No books currently borrowed from library.</p>
            ) : (
              <div className="space-y-3">
                {borrowedBooks.map(bk => (
                  <div key={bk.bookId} className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-white">{bk.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-3">
                        <span>Issued Date: <b>{bk.issueDate}</b></span>
                        <span className="text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
                          <Clock size={12} /> Due: <b>{bk.dueDate} (30 Days)</b>
                        </span>
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleRenewBook(bk.bookId)} 
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-all"
                      >
                        <RefreshCw size={14} /> Renew
                      </button>
                      <button 
                        onClick={() => handleReturnBook(bk.bookId)} 
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-all"
                      >
                        <CheckCircle size={14} /> Return
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-slate-800 dark:text-white">Available Books Catalog</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {books.map(bk => {
                const isAlreadyBorrowed = borrowedBooks.some(b => b.bookId === bk.id);
                return (
                  <div key={bk.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">{bk.subject}</p>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-white">{bk.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">Available Copies: <b>{bk.available}</b> / {bk.total}</p>
                    </div>
                    <button 
                      onClick={() => handleBorrowBook(bk)} 
                      disabled={bk.available === 0 || isAlreadyBorrowed} 
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white transition-all ${
                        isAlreadyBorrowed ? 'bg-emerald-600 cursor-default' :
                        bk.available > 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {isAlreadyBorrowed ? 'Borrowed' : bk.available > 0 ? 'Borrow Book' : 'Out of Stock'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl relative animate-in fade-in zoom-in-95">
            
            <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
              <h3 className="text-base font-black text-slate-800 dark:text-white flex items-center gap-2">
                <Edit3 size={18} className="text-emerald-600" /> Edit Student Profile
              </h3>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center">
                  <div className="relative mb-2">
                    <img 
                      src={formData.avatarUrl || 'https://via.placeholder.com/150'} 
                      alt="Avatar" 
                      className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
                    />
                    <label className="absolute bottom-0 right-0 p-1 bg-emerald-600 text-white rounded-full cursor-pointer hover:scale-110 transition-all shadow">
                      <Camera size={12} />
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => handleImageUpload(e, 'avatarUrl')} 
                      />
                    </label>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">Profile Photo</span>
                </div>

                <div className="flex flex-col items-center justify-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center">
                  <div className="relative mb-2 flex items-center justify-center w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden">
                    {formData.idCardUrl ? (
                      <img src={formData.idCardUrl} alt="ID Card" className="w-full h-full object-cover" />
                    ) : (
                      <IdCard size={24} className="text-slate-400" />
                    )}
                    <label className="absolute bottom-1 right-1 p-1 bg-emerald-600 text-white rounded-full cursor-pointer hover:scale-110 transition-all shadow">
                      <Camera size={12} />
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => handleImageUpload(e, 'idCardUrl')} 
                      />
                    </label>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">Upload ID Card</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Class</label>
                    <input
                      type="text"
                      value={formData.className}
                      onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Roll No</label>
                    <input
                      type="text"
                      value={formData.rollNo}
                      onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                      className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
                >
                  Save Changes
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}