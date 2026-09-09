import { useState, useMemo } from 'react';
import { 
  Users, 
  UserCheck, 
  Wallet, 
  Bell, 
  Plus, 
  Layers, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter
} from 'lucide-react';
import StudentSection from './StudentSection';
import FacultySection from './FacultySection';
import AccountsSection from './AccountsSection';
import NoticeSection from './NoticeSection';
import BulkStudentUpload from './BulkStudentUpload';

export default function AdminView({ 
  activeTab = 'overview', 
  students = [], 
  setStudents = () => {}, 
  teachers = [], 
  setTeachers = () => {}, 
  notices = [], 
  setNotices = () => {},
  setShowNoticeModal = () => {}, 
  setShowStudentModal = () => {} 
}) {
  const [classFilter, setClassFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Dynamic Student Metrics
  const totalStudentsCount = students?.length || 0;
  
  const paidStudentsCount = useMemo(() => {
    return Array.isArray(students) 
      ? students.filter(s => s.feesPaid || s.feeStatus === 'Paid').length 
      : 0;
  }, [students]);

  const unpaidStudentsCount = totalStudentsCount - paidStudentsCount;
  
  const studentPaidPercentage = totalStudentsCount > 0 
    ? Math.round((paidStudentsCount / totalStudentsCount) * 100) 
    : 0;

  // 2. Dynamic Faculty Metrics
  const totalTeachersCount = teachers?.length || 0;
  
  const paidTeachersCount = useMemo(() => {
    return Array.isArray(teachers) 
      ? teachers.filter(t => t.salaryPaid || t.status === 'Paid').length 
      : 0;
  }, [teachers]);

  const pendingTeachersCount = totalTeachersCount - paidTeachersCount;
  
  const teacherPaidPercentage = totalTeachersCount > 0 
    ? Math.round((paidTeachersCount / totalTeachersCount) * 100) 
    : 0;

  // 3. Revenue Calculation
  const totalRevenue = useMemo(() => {
    if (!Array.isArray(students) || students.length === 0) return 0;
    return students.reduce((sum, s) => {
      const isPaid = s.feesPaid || s.feeStatus === 'Paid';
      return sum + (isPaid ? (Number(s.feeAmount) || 12500) : 0);
    }, 0);
  }, [students]);

  // 4. Class-Wise Dynamic Grouping
  const classWiseData = useMemo(() => {
    if (!Array.isArray(students)) return {};
    return students.reduce((acc, student) => {
      const className = student.class || 'Unassigned';
      if (!acc[className]) {
        acc[className] = { total: 0, paid: 0, unpaid: 0 };
      }
      acc[className].total += 1;
      if (student.feesPaid || student.feeStatus === 'Paid') {
        acc[className].paid += 1;
      } else {
        acc[className].unpaid += 1;
      }
      return acc;
    }, {});
  }, [students]);

  // Extract unique classes
  const availableClasses = useMemo(() => {
    return ['All', ...Object.keys(classWiseData)];
  }, [classWiseData]);

  // Filtered classes list
  const filteredClassKeys = useMemo(() => {
    return Object.keys(classWiseData).filter(cls => {
      const matchesFilter = classFilter === 'All' || cls === classFilter;
      const matchesSearch = cls.toLowerCase().includes(searchQuery.toLowerCase().trim());
      return matchesFilter && matchesSearch;
    });
  }, [classWiseData, classFilter, searchQuery]);

  return (
    <div className="space-y-6">

      {/* ---------------- OVERVIEW TAB ---------------- */}
      {activeTab === 'overview' && (
        <div className="space-y-6">

          {/* DASHBOARD HEADER */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">
                Admin Dashboard
              </h2>
              <p className="text-xs font-semibold text-slate-400 mt-0.5">
                Real-time operational summary & financial metrics
              </p>
            </div>
          </div>
          
          {/* TOP STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total Students */}
            <div 
              className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between transition-all group"
            >
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Students</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">{totalStudentsCount}</h3>
                <p className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5 mt-1">
                  <ArrowUpRight size={12} /> {studentPaidPercentage}% Fees Cleared
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users size={20} />
              </div>
            </div>

            {/* Total Faculty */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Faculty</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">{totalTeachersCount}</h3>
                <p className="text-[10px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-0.5 mt-1">
                  <ArrowUpRight size={12} /> {teacherPaidPercentage}% Salaries Paid
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <UserCheck size={20} />
              </div>
            </div>

            {/* Total Fee Revenue */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Collected Revenue</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </h3>
                <p className="text-[10px] font-bold text-purple-600 dark:text-purple-400 flex items-center gap-0.5 mt-1">
                  <ArrowUpRight size={12} /> Fee Collections
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Wallet size={20} />
              </div>
            </div>

            {/* Active Notices */}
            <div 
              className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between transition-all group"
            >
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Notices</p>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-1">{notices ? notices.length : 0}</h3>
                <p className="text-[10px] font-bold text-rose-500 flex items-center gap-0.5 mt-1">
                  <ArrowDownRight size={12} /> Published Bulletins
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bell size={20} />
              </div>
            </div>

          </div>

          {/* CIRCULAR CHARTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* CHART 1: STUDENT OVERALL FEE STATUS */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-4 w-full text-left border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                <span>🎓 Overall Student Fee Status</span>
                <span className="text-[10px] font-bold text-slate-400">{totalStudentsCount} Total</span>
              </h3>

              <div className="relative w-36 h-36 flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-100 dark:text-slate-800" strokeWidth="3.8" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-emerald-500 transition-all duration-1000 ease-out" strokeDasharray={`${studentPaidPercentage}, 100`} strokeWidth="3.8" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute text-center">
                  <span className="text-2xl font-black text-slate-800 dark:text-white">{studentPaidPercentage}%</span>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Paid Fees</p>
                </div>
              </div>

              <div className="flex gap-6 mt-2 text-xs font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                  <span className="text-slate-600 dark:text-slate-300">Paid: {paidStudentsCount}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700 inline-block"></span>
                  <span className="text-slate-600 dark:text-slate-300">Pending: {unpaidStudentsCount}</span>
                </div>
              </div>
            </div>

            {/* CHART 2: TEACHER SALARY PAYMENT STATUS */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-4 w-full text-left border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                <span>👨‍🏫 Teacher Salary Status</span>
                <span className="text-[10px] font-bold text-slate-400">{totalTeachersCount} Total</span>
              </h3>

              <div className="relative w-36 h-36 flex items-center justify-center my-2">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path className="text-slate-100 dark:text-slate-800" strokeWidth="3.8" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-rose-500 transition-all duration-1000 ease-out" strokeDasharray={`${teacherPaidPercentage}, 100`} strokeWidth="3.8" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute text-center">
                  <span className="text-2xl font-black text-slate-800 dark:text-white">{teacherPaidPercentage}%</span>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Salary Paid</p>
                </div>
              </div>

              <div className="flex gap-6 mt-2 text-xs font-bold">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block"></span>
                  <span className="text-slate-600 dark:text-slate-300">Paid: {paidTeachersCount}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-700 inline-block"></span>
                  <span className="text-slate-600 dark:text-slate-300">Pending: {pendingTeachersCount}</span>
                </div>
              </div>
            </div>

          </div>

          {/* CLASS-WISE PAYMENT BREAKDOWN */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            
            {/* Header + Search/Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="text-emerald-600" size={18} />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-white">
                  Class-Wise Fee Breakdown
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {/* Search Bar */}
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                  <input 
                    type="text"
                    placeholder="Search Class..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>

                {/* Filter Dropdown */}
                <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-xl">
                  <Filter size={13} className="text-slate-400" />
                  <select 
                    value={classFilter} 
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none"
                  >
                    {availableClasses.map(cls => (
                      <option key={cls} value={cls} className="dark:bg-slate-900">{cls}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Class Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredClassKeys.length > 0 ? (
                filteredClassKeys.map((cls) => {
                  const item = classWiseData[cls];
                  const pct = item.total > 0 ? Math.round((item.paid / item.total) * 100) : 0;

                  return (
                    <div key={cls} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-extrabold text-slate-800 dark:text-white uppercase tracking-wider">
                          Class: {cls}
                        </span>
                        <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                          {pct}% Paid
                        </span>
                      </div>

                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between text-[11px] text-slate-500 font-semibold pt-1">
                        <span>Total: <b>{item.total}</b></span>
                        <span className="text-emerald-600 dark:text-emerald-400">Paid: <b>{item.paid}</b></span>
                        <span className="text-rose-500">Pending: <b>{item.unpaid}</b></span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full py-8 text-center text-xs font-bold text-slate-400">
                  No classes matching criteria.
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* ---------------- ACCOUNTING TAB ---------------- */}
      {activeTab === 'accounts' && (
        <AccountsSection 
          // students={students} 
          // setStudents={setStudents} 
          // teachers={teachers} 
          // setTeachers={setTeachers} 
        />
      )}

      {/* ---------------- STUDENTS TAB ---------------- */}
      {activeTab === 'students' && (
        <StudentSection students={students} setStudents={setStudents} />
      )}

      {/* ---------------- TEACHERS TAB ---------------- */}
      {(activeTab === 'teachers' || activeTab === 'faculty') && (
        <FacultySection teachers={teachers} setTeachers={setTeachers} />
      )}

      {/* ---------------- NOTICES TAB (Admin Access Only) ---------------- */}
{activeTab === 'notices' && (
  <NoticeSection 
    notices={notices} 
    setNotices={setNotices} 
    setShowNoticeModal={setShowNoticeModal} 
  />
)}

{/* Settings Tab Content */}
{activeTab === 'settings' && (
  <div className="space-y-6">
    <h2 className="text-xl font-black text-slate-800 dark:text-white">
      System Settings
    </h2>
    
    {/* Bulk Student Creator Component */}
    <BulkStudentUpload setStudents={setStudents} />
  </div>
)}

    </div>
  );
}