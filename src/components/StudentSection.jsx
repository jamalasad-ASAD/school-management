import  { useState } from 'react';
import { 
  Users, Search, Filter, Plus, Edit2, Trash2, 
  CheckCircle, AlertCircle, X, Phone, User
} from 'lucide-react';
import { api } from '../api';

export default function StudentSection({ students, setStudents }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    class: 'Class 10',
    rollNo: '',
    email: '',
    phone: '',
    parentContact: '',
    feesPaid: false
  });

  // Filter Logic
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.rollNo.toString().includes(searchTerm);
    const matchesClass = selectedClass === 'All' || student.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  // Unique Classes for Filter Dropdown
  const classList = ['All', ...new Set(students.map(s => s.class))];

  // Handle Form Input Change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Open Modal for Add
  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setFormData({ name: '', class: 'Class 10', rollNo: '', email: '', phone: '', parentContact: '', feesPaid: false });
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setFormData({
      name: student.name,
      class: student.class,
      rollNo: student.rollNo,
      email: student.email || '',
      phone: student.phone || '',
      parentContact: student.contact || student.parentContact || '',
      feesPaid: student.feesPaid
    });
    setIsModalOpen(true);
  };

  // Save Student (Add / Update) - persists to backend (MongoDB)
  const handleSaveStudent = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        const updated = await api.updateStudent(editingStudent.id, {
          ...formData,
          contact: formData.parentContact,
        });
        setStudents(prev => prev.map(s => s.id === editingStudent.id ? updated : s));
      } else {
        const created = await api.createStudent({
          id: `STU-${Date.now().toString().slice(-4)}`,
          ...formData,
          contact: formData.parentContact,
        });
        setStudents(prev => [...prev, created]);
        const delivery = created.notifications || {};
        alert(`Student account created. Email: ${delivery.email || 'unknown'}, SMS: ${delivery.sms || 'unknown'}.`);
      }
      setIsModalOpen(false);
    } catch (err) {
      alert(`Could not save student: ${err.message}`);
    }
  };

  // Toggle Fee Status - persists to backend
  const handleToggleFeeStatus = async (id) => {
    const student = students.find(s => s.id === id);
    if (!student) return;
    try {
      const updated = await api.updateStudent(id, { feesPaid: !student.feesPaid });
      setStudents(prev => prev.map(s => s.id === id ? updated : s));
    } catch (err) {
      alert(`Could not update fee status: ${err.message}`);
    }
  };

  // Delete Student - persists to backend
  const handleDeleteStudent = async (id) => {
    if (window.confirm("Kya aap is student record ko delete karna chahte hain?")) {
      try {
        await api.deleteStudent(id);
        setStudents(prev => prev.filter(s => s.id !== id));
      } catch (err) {
        alert(`Could not delete student: ${err.message}`);
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* SECTION HEADER & ACTIONS */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-emerald-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Users className="text-emerald-600" size={20} />
            Student Management
          </h2>
          <p className="text-xs text-slate-400 font-medium">Manage and view all enrolled students</p>
        </div>

        {/* SEARCH, FILTER & ADD BUTTON */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 sm:w-48">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search student or roll no..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 text-slate-800 dark:text-white"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="pl-3 pr-8 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none text-slate-800 dark:text-white appearance-none cursor-pointer font-bold"
            >
              {classList.map(cls => (
                <option key={cls} value={cls}>{cls === 'All' ? 'All Classes' : cls}</option>
              ))}
            </select>
            <Filter size={12} className="absolute right-2.5 top-3 text-slate-400 pointer-events-none" />
          </div>

          {/* Add Student Button */}
          <button 
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all"
          >
            <Plus size={16} /> Add Student
          </button>
        </div>
      </div>

      {/* STUDENT TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-900/10 dark:bg-emerald-950/40 text-[11px] font-extrabold uppercase text-emerald-900 dark:text-emerald-300">
                <th className="p-3.5">Student Details</th>
                <th className="p-3.5">Class</th>
                <th className="p-3.5">Roll No</th>
                <th className="p-3.5">Parent Contact</th>
                <th className="p-3.5">Fee Status</th>
                <th className="p-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all">
                    {/* Name & Avatar */}
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200 font-bold flex items-center justify-center shrink-0">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white">{student.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">ID: {student.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5 font-bold text-slate-700 dark:text-slate-300">{student.class}</td>
                    <td className="p-3.5 font-mono font-bold text-slate-600 dark:text-slate-400">{student.rollNo}</td>
                    
                    <td className="p-3.5 text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <Phone size={12} className="text-slate-400" />
                        <span>{student.parentContact || 'N/A'}</span>
                      </div>
                    </td>

                    {/* Interactive Fee Status Badge */}
                    <td className="p-3.5">
                      <button 
                        onClick={() => handleToggleFeeStatus(student.id)}
                        title="Click to toggle fee status"
                        className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 transition-transform active:scale-95 ${
                          student.feesPaid 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' 
                            : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {student.feesPaid ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                        {student.feesPaid ? 'PAID' : 'PENDING'}
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="p-3.5">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleOpenEditModal(student)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-emerald-600 transition-colors"
                          title="Edit Student"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button 
                          onClick={() => handleDeleteStudent(student.id)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-rose-600 transition-colors"
                          title="Delete Student"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-6 text-center text-slate-400 font-semibold">
                    No student records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT STUDENT MODAL POPUP */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                <User size={16} className="text-emerald-600" />
                {editingStudent ? 'Edit Student Details' : 'Add New Student'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveStudent} className="p-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Student Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Class</label>
                  <select
                    name="class"
                    value={formData.class}
                    onChange={handleInputChange}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500 font-medium"
                  >
                    <option value="Class 8">Class 8</option>
                    <option value="Class 9">Class 9</option>
                    <option value="Class 10">Class 10</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 12">Class 12</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Roll Number</label>
                  <input 
                    type="number" 
                    name="rollNo"
                    required
                    value={formData.rollNo}
                    onChange={handleInputChange}
                    placeholder="e.g. 101"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Student Login Email *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="student@school.com" className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500 font-medium" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Student Mobile *</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="+91 9876543210" className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500 font-medium" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Parent Contact Number</label>
                <input 
                  type="text" 
                  name="parentContact"
                  value={formData.parentContact}
                  onChange={handleInputChange}
                  placeholder="e.g. +91 9876543210"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="feesPaid"
                  name="feesPaid"
                  checked={formData.feesPaid}
                  onChange={handleInputChange}
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <label htmlFor="feesPaid" className="font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                  Mark Tuition Fee as Paid
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-md active:scale-95 transition-all"
                >
                  {editingStudent ? 'Update Details' : 'Save Student'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}