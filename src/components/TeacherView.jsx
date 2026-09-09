import { useState } from 'react';
import { 
  Users, 
  CalendarCheck, 
  FileSpreadsheet, 
  CheckCircle2, 
  XCircle, 
  Save, 
  Search,
  BookOpen,
  Mail,
  Phone,
  Clock,
  Edit3,
  X,
  Camera,
  User,
  CalendarDays
} from 'lucide-react';

export default function TeacherView({
  activeTab,
  notices = [],
  students = [],
  grades = {},
  setGrades,
  toggleAttendance,
  progressReports = {},
  updateProgressReport,
}) {
  // Editable Teacher Profile State with Avatar URL
  const teacherNotices = notices.filter(
    (notice) => notice.targetAudience === 'All' || notice.targetAudience === 'Teachers'
  );
  const [teacherProfile, setTeacherProfile] = useState({
    name: 'Dr. Anjali Mehta',
    role: 'Senior Faculty',
    department: 'Mathematics & Science',
    assignedClass: 'Class 10-A',
    email: 'anjali.m@edupulse.edu',
    phone: '+91 98765 43210',
    qualification: 'Ph.D. in Applied Mathematics',
    experience: '8 Years',
    avatar: ''
  });

  // Edit Profile Modal States
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editFormData, setEditFormData] = useState({ ...teacherProfile });

  // Weekly Timetable Data
  const weeklySchedule = [
    {
      day: 'Monday',
      schedule: [
        { time: '08:00 AM - 08:45 AM', class: 'Class 10-A', subject: 'Mathematics', room: 'Room 101' },
        { time: '08:45 AM - 09:30 AM', class: 'Class 9-B', subject: 'Science', room: 'Lab 2' },
        { time: '09:30 AM - 10:15 AM', class: 'Class 10-B', subject: 'Mathematics', room: 'Room 102' },
        { time: '10:15 AM - 10:30 AM', class: 'Break', subject: 'Tea Break', room: 'Staff Room' },
        { time: '10:30 AM - 11:15 AM', class: 'Class 10-A', subject: 'Maths Lab', room: 'Computer Lab' },
      ]
    },
    {
      day: 'Tuesday',
      schedule: [
        { time: '08:00 AM - 08:45 AM', class: 'Class 9-A', subject: 'Science', room: 'Room 105' },
        { time: '08:45 AM - 09:30 AM', class: 'Class 10-A', subject: 'Mathematics', room: 'Room 101' },
        { time: '09:30 AM - 10:15 AM', class: 'Free Period', subject: 'Lesson Planning', room: 'Staff Room' },
        { time: '10:15 AM - 10:30 AM', class: 'Break', subject: 'Tea Break', room: 'Staff Room' },
        { time: '10:30 AM - 11:15 AM', class: 'Class 10-B', subject: 'Science', room: 'Lab 1' },
      ]
    },
    {
      day: 'Wednesday',
      schedule: [
        { time: '08:00 AM - 08:45 AM', class: 'Class 10-A', subject: 'Mathematics', room: 'Room 101' },
        { time: '08:45 AM - 09:30 AM', class: 'Class 10-A', subject: 'Physics Practical', room: 'Physics Lab' },
        { time: '09:30 AM - 10:15 AM', class: 'Class 9-B', subject: 'Mathematics', room: 'Room 103' },
        { time: '10:15 AM - 10:30 AM', class: 'Break', subject: 'Tea Break', room: 'Staff Room' },
        { time: '10:30 AM - 11:15 AM', class: 'Free Period', subject: 'Paper Evaluation', room: 'Staff Room' },
      ]
    },
    {
      day: 'Thursday',
      schedule: [
        { time: '08:00 AM - 08:45 AM', class: 'Class 10-B', subject: 'Science', room: 'Lab 1' },
        { time: '08:45 AM - 09:30 AM', class: 'Class 10-A', subject: 'Mathematics', room: 'Room 101' },
        { time: '09:30 AM - 10:15 AM', class: 'Class 9-A', subject: 'Science', room: 'Room 105' },
        { time: '10:15 AM - 10:30 AM', class: 'Break', subject: 'Tea Break', room: 'Staff Room' },
        { time: '10:30 AM - 11:15 AM', class: 'Class 10-A', subject: 'Remedial Class', room: 'Room 101' },
      ]
    },
    {
      day: 'Friday',
      schedule: [
        { time: '08:00 AM - 08:45 AM', class: 'Class 10-A', subject: 'Mathematics Test', room: 'Room 101' },
        { time: '08:45 AM - 09:30 AM', class: 'Class 9-B', subject: 'Science', room: 'Lab 2' },
        { time: '09:30 AM - 10:15 AM', class: 'Class 10-B', subject: 'Mathematics', room: 'Room 102' },
        { time: '10:15 AM - 10:30 AM', class: 'Break', subject: 'Tea Break', room: 'Staff Room' },
        { time: '10:30 AM - 11:15 AM', class: 'All Classes', subject: 'Weekly Assembly', room: 'Auditorium' },
      ]
    },
    {
      day: 'Saturday',
      schedule: [
        { time: '08:00 AM - 08:45 AM', class: 'Class 10-A', subject: 'Revision Class', room: 'Room 101' },
        { time: '08:45 AM - 09:30 AM', class: 'Class 10-A', subject: 'Doubt Clearing', room: 'Room 101' },
        { time: '09:30 AM - 10:15 AM', class: 'Staff', subject: 'Department Meeting', room: 'Conference Room' },
      ]
    }
  ];

  // Students + grades now come from the backend via props. Merge grade
  // subjects (from MongoDB) onto each student for display/editing.
  const studentsWithGrades = students.map((s) => ({
    ...s,
    maths: grades[s.id]?.maths ?? 0,
    science: grades[s.id]?.science ?? 0,
    english: grades[s.id]?.english ?? 0,
  }));

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [gradeData, setGradeData] = useState({});

  // Image Upload Handler
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditFormData({ ...editFormData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Profile Handler
  const handleSaveProfile = (e) => {
    e.preventDefault();
    setTeacherProfile({ ...editFormData });
    setIsEditingProfile(false);
  };

  // Handle Grade Input Change
  const handleGradeChange = (id, subject, value) => {
    setGradeData({
      ...gradeData,
      [id]: {
        ...gradeData[id],
        [subject]: value
      }
    });
  };

  // Save Marks Handler - persists to backend (MongoDB) via setGrades prop
  const handleSaveGrades = (id) => {
    const existing = grades[id] || {};
    const edited = gradeData[id] || {};
    const merged = {
      maths: edited.maths !== undefined ? Number(edited.maths) : (existing.maths ?? 0),
      science: edited.science !== undefined ? Number(edited.science) : (existing.science ?? 0),
      english: edited.english !== undefined ? Number(edited.english) : (existing.english ?? 0),
    };

    if (setGrades) setGrades(id, merged);
    alert(`Marks updated successfully for Student ID: ${id}`);
  };

  // Filtered Students Search
  const filteredStudents = studentsWithGrades.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (s.rollNo || '').toString().includes(searchQuery)
  );

  const presentCount = students.filter(s => s.attendance === 'Present').length;
  const attendancePercentage = students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0;

  const activeDaySchedule = weeklySchedule.find(d => d.day === selectedDay)?.schedule || [];

  return (
    <div className="space-y-6">

      {/* DASHBOARD OVERVIEW TAB */}
      {(activeTab === 'overview' || !activeTab) && (
        <div className="space-y-6">
          
          {/* HEADER */}
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
              <BookOpen className="text-emerald-500" size={24} /> Teacher Dashboard
            </h2>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">
              Welcome back! Here is your class overview and personal profile.
            </p>
          </div>

          {/* TEACHER PROFILE CARD */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm relative">
            <button
              onClick={() => {
                setEditFormData({ ...teacherProfile });
                setIsEditingProfile(true);
              }}
              className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-600 hover:text-white text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-xl transition-all border border-emerald-200 dark:border-emerald-800 cursor-pointer"
            >
              <Edit3 size={14} /> Edit Profile
            </button>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pr-12 md:pr-0">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-emerald-600 text-white flex items-center justify-center font-black text-2xl shadow-lg shadow-emerald-600/30 shrink-0 border-2 border-white dark:border-slate-800">
                  {teacherProfile.avatar ? (
                    <img src={teacherProfile.avatar} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span>{teacherProfile.name.charAt(4) || 'T'}</span>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black text-slate-800 dark:text-white">{teacherProfile.name}</h3>
                    <span className="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 text-[10px] font-black uppercase px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                      {teacherProfile.role}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-400 mt-0.5">{teacherProfile.department}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1.5"><Mail size={13} className="text-slate-400" /> {teacherProfile.email}</span>
                    <span className="flex items-center gap-1.5"><Phone size={13} className="text-slate-400" /> {teacherProfile.phone}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 pt-4 md:pt-0 md:pl-6">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase block">Class Teacher</span>
                  <span className="text-xs font-black text-slate-800 dark:text-white">{teacherProfile.assignedClass}</span>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase block">Qualification</span>
                  <span className="text-xs font-black text-slate-800 dark:text-white truncate block">{teacherProfile.qualification}</span>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase block">Experience</span>
                  <span className="text-xs font-black text-slate-800 dark:text-white">{teacherProfile.experience}</span>
                </div>
              </div>
            </div>
          </div>

          {/* OVERALL VIEW STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Total Strength</span>
                <div className="p-2 bg-blue-50 dark:bg-blue-950/50 text-blue-600 rounded-xl">
                  <Users size={18} />
                </div>
              </div>
              <p className="text-2xl font-black text-slate-800 dark:text-white">{students.length} Students</p>
              <p className="text-[11px] font-semibold text-slate-400">Enrolled in {teacherProfile.assignedClass}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Today's Attendance</span>
                <div className="p-2 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 rounded-xl">
                  <CalendarCheck size={18} />
                </div>
              </div>
              <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{presentCount} / {students.length}</p>
              <p className="text-[11px] font-semibold text-emerald-600/80">{attendancePercentage}% Present Today</p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Upcoming Period</span>
                <div className="p-2 bg-amber-50 dark:bg-amber-950/50 text-amber-600 rounded-xl">
                  <Clock size={18} />
                </div>
              </div>
              <p className="text-2xl font-black text-slate-800 dark:text-white">10:30 AM</p>
              <p className="text-[11px] font-semibold text-slate-400">Maths - Class 10-B (Room 102)</p>
            </div>
          </div>

          {/* NOTICE BOARD SECTION HERE */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
              Teacher Notices & Announcements
            </h3>

            <div className="space-y-3">
              {teacherNotices.length > 0 ? (
                teacherNotices.map((notice) => (
                  <div key={notice.id} className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-sm text-slate-800 dark:text-white">{notice.title}</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                        {notice.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">{notice.description}</p>
                    <p className="text-[10px] text-slate-400">{notice.date}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 font-semibold py-2">No active notices found.</p>
              )}
            </div>
          </div>
          
          {/* QUICK STUDENT SUMMARY TABLE */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-5 space-y-3">
            <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
              Class Overview Snapshot
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[11px] font-extrabold uppercase text-slate-400">
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Avg Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs font-semibold">
                  {studentsWithGrades.map((st) => {
                    const avgScore = Math.round(((st.maths || 0) + (st.science || 0) + (st.english || 0)) / 3);
                    return (
                      <tr key={st.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="p-3 font-bold text-slate-400">{st.rollNo}</td>
                        <td className="p-3 font-bold text-slate-800 dark:text-white">{st.name}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                            st.attendance === 'Present' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                          }`}>
                            {st.attendance}
                          </span>
                        </td>
                        <td className="p-3 text-right font-black text-slate-800 dark:text-white">
                          {avgScore}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* WEEKLY TIMETABLE TAB */}
      {activeTab === 'timetable' && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
              <CalendarDays className="text-emerald-500" size={24} /> Weekly Class Timetable
            </h2>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">
              Check your class schedule, subjects, timings, and assigned room numbers.
            </p>
          </div>

          {/* DAY SELECTOR TABS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {weeklySchedule.map((item) => (
              <button
                key={item.day}
                onClick={() => setSelectedDay(item.day)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  selectedDay === item.day
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800'
                }`}
              >
                {item.day}
              </button>
            ))}
          </div>

          {/* SCHEDULE CARDS FOR SELECTED DAY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeDaySchedule.map((slot, index) => (
              <div 
                key={index} 
                className={`p-4 rounded-2xl border shadow-sm transition-all ${
                  slot.class === 'Break' || slot.class === 'Free Period'
                    ? 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800'
                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-emerald-500/50'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5 mb-3">
                  <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-500 dark:text-slate-400">
                    <Clock size={14} className="text-emerald-500" /> {slot.time}
                  </span>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400">
                    {slot.room}
                  </span>
                </div>

                <h4 className="text-base font-black text-slate-800 dark:text-white">
                  {slot.subject}
                </h4>
                <p className="text-xs font-bold text-slate-400 mt-1">
                  {slot.class}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL POPUP */}
      {isEditingProfile && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-extrabold text-slate-800 dark:text-white text-base">Edit Teacher Profile</h3>
              <button 
                onClick={() => setIsEditingProfile(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              
              {/* PROFILE IMAGE EDIT UI */}
              <div className="flex items-center justify-center">
                <div className="relative group">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-emerald-600 text-white flex items-center justify-center font-black text-3xl shadow-md border-2 border-slate-200 dark:border-slate-700">
                    {editFormData.avatar ? (
                      <img src={editFormData.avatar} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <User size={36} />
                    )}
                  </div>
                  <label className="absolute -bottom-1 -right-1 p-2 bg-emerald-600 text-white rounded-xl shadow-md hover:bg-emerald-700 cursor-pointer transition-all">
                    <Camera size={14} />
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageChange} 
                      className="hidden" 
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Department</label>
                  <input
                    type="text"
                    required
                    value={editFormData.department}
                    onChange={(e) => setEditFormData({ ...editFormData, department: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Assigned Class</label>
                  <input
                    type="text"
                    required
                    value={editFormData.assignedClass}
                    onChange={(e) => setEditFormData({ ...editFormData, assignedClass: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={editFormData.email}
                    onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={editFormData.phone}
                    onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Qualification</label>
                  <input
                    type="text"
                    value={editFormData.qualification}
                    onChange={(e) => setEditFormData({ ...editFormData, qualification: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-extrabold text-slate-500 uppercase block mb-1">Experience</label>
                  <input
                    type="text"
                    value={editFormData.experience}
                    onChange={(e) => setEditFormData({ ...editFormData, experience: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md"
                >
                  Save Changes
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ATTENDANCE TAB */}
      {activeTab === 'attendance' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
                <CalendarCheck className="text-emerald-500" size={22} /> Daily Attendance Register
              </h2>
              <p className="text-xs text-slate-400 font-semibold">Mark present/absent status for {teacherProfile.assignedClass}</p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search student..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-[11px] font-extrabold uppercase text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <th className="p-4">Roll No</th>
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs font-semibold">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-4 font-bold text-slate-400">{student.rollNo}</td>
                    <td className="p-4 font-bold text-slate-800 dark:text-white">{student.name}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                        student.attendance === 'Present' 
                          ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400' 
                          : 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400'
                      }`}>
                        {student.attendance === 'Present' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                        {student.attendance}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => toggleAttendance(student.id)}
                        className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl transition-all"
                      >
                        Toggle Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* GRADEBOOK TAB */}
      {activeTab === 'gradebook' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="text-emerald-500" size={22} /> Student Gradebook
            </h2>
            <p className="text-xs text-slate-400 font-semibold">Update subject marks for students</p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-[11px] font-extrabold uppercase text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Maths (100)</th>
                  <th className="p-4">Science (100)</th>
                  <th className="p-4">English (100)</th>
                  <th className="p-4 text-right">Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs font-semibold">
                {studentsWithGrades.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-4 font-bold text-slate-800 dark:text-white">{student.name}</td>
                    
                    <td className="p-4">
                      <input 
                        type="number"
                        defaultValue={student.maths}
                        onChange={(e) => handleGradeChange(student.id, 'maths', e.target.value)}
                        className="w-16 px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </td>

                    <td className="p-4">
                      <input 
                        type="number"
                        defaultValue={student.science}
                        onChange={(e) => handleGradeChange(student.id, 'science', e.target.value)}
                        className="w-16 px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </td>

                    <td className="p-4">
                      <input 
                        type="number"
                        defaultValue={student.english}
                        onChange={(e) => handleGradeChange(student.id, 'english', e.target.value)}
                        className="w-16 px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500"
                      />
                    </td>

                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleSaveGrades(student.id)}
                        className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition-all active:scale-95 inline-flex items-center gap-1"
                      >
                        <Save size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}