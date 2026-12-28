import { useState } from 'react';
import { 
  UserCheck, Search, Plus, Edit2, Trash2, 
  CheckCircle, AlertCircle, X, Phone, Mail, BookOpen, Clock 
} from 'lucide-react';
import { api } from '../api';

export default function FacultySection({ teachers = [], setTeachers }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    assignedClass: '',
    phone: '',
    email: '',
    salaryPaid: false
  });

  // Search Filter
  const filteredTeachers = teachers.filter(teacher => 
    teacher.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.assignedClass?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleOpenAddModal = () => {
    setEditingTeacher(null);
    setFormData({ name: '', subject: '', assignedClass: '', phone: '', email: '', salaryPaid: false });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      name: teacher.name || '',
      subject: teacher.subject || '',
      assignedClass: teacher.assignedClass || '',
      phone: teacher.phone || '',
      email: teacher.email || '',
      salaryPaid: teacher.salaryPaid || false
    });
    setIsModalOpen(true);
  };

  const handleSaveTeacher = async (e) => {
    e.preventDefault();
    try {
      if (editingTeacher) {
        const updated = await api.updateTeacher(editingTeacher.id, formData);
        setTeachers(prev => prev.map(t => t.id === editingTeacher.id ? updated : t));
      } else {
        const created = await api.createTeacher({
          id: `FAC-${Date.now().toString().slice(-4)}`,
          ...formData,
          classTeacher: formData.assignedClass,
        });
        setTeachers(prev => [...prev, created]);
        const delivery = created.notifications || {};
        alert(`Teacher account created. Email: ${delivery.email || 'unknown'}, SMS: ${delivery.sms || 'unknown'}.`);
      }
      setIsModalOpen(false);
    } catch (err) {
      alert(`Could not save teacher: ${err.message}`);
    }
  };

  const handleToggleSalary = async (id) => {
    const teacher = teachers.find(t => t.id === id);
    if (!teacher) return;
    try {
      const updated = await api.updateTeacher(id, { salaryPaid: !teacher.salaryPaid });
      setTeachers(prev => prev.map(t => t.id === id ? updated : t));
    } catch (err) {
      alert(`Could not update salary status: ${err.message}`);
    }
  };

  const handleDeleteTeacher = async (id) => {
    if (window.confirm("Kya aap is faculty record ko delete karna chahte hain?")) {
      try {
        await api.deleteTeacher(id);
        setTeachers(prev => prev.filter(t => t.id !== id));
      } catch (err) {
        alert(`Could not delete teacher: ${err.message}`);
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-emerald-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <UserCheck className="text-blue-600" size={20} />
            Faculty Management (Admin Control)
          </h2>
          <p className="text-xs text-slate-400 font-medium">Add new faculty, assign subjects, and manage salary records</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name, subject, class..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-white"
            />
          </div>

          <button 
            onClick={handleOpenAddModal}
            className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all shrink-0"
          >
            <Plus size={16} /> Add Faculty
          </button>
        </div>
      </div>

      {/* FACULTY TABLE */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-900/10 dark:bg-blue-950/40 text-[11px] font-extrabold uppercase text-blue-900 dark:text-blue-300">
                <th className="p-3.5">Faculty Name</th>
                <th className="p-3.5">Subject & Class</th>
                <th className="p-3.5">Contact Details</th>
                <th className="p-3.5">Salary Status</th>
                <th className="p-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {filteredTeachers.length > 0 ? (
                filteredTeachers.map(teacher => (
                  <tr key={teacher.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all">
                    <td className="p-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200 font-extrabold flex items-center justify-center shrink-0 border border-blue-200 dark:border-blue-800">
                          {teacher.name ? teacher.name.charAt(0).toUpperCase() : 'F'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white">{teacher.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono">ID: {teacher.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[11px]">
                          <BookOpen size={12} />
                          {teacher.subject || 'N/A'}
                        </span>
                      </div>
                      {teacher.assignedClass && (
                        <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                          <Clock size={10} /> Class: {teacher.assignedClass}
                        </div>
                      )}
                    </td>

                    <td className="p-3.5 text-slate-600 dark:text-slate-300 space-y-0.5">
                      {teacher.phone && (
                        <div className="flex items-center gap-1.5">
                          <Phone size={12} className="text-slate-400" />
                          <span>{teacher.phone}</span>
                        </div>
                      )}
                      {teacher.email && (
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <Mail size={12} />
                          <span>{teacher.email}</span>
                        </div>
                      )}
                    </td>

                    <td className="p-3.5">
                      <button 
                        onClick={() => handleToggleSalary(teacher.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 transition-transform active:scale-95 ${
                          teacher.salaryPaid 
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' 
                            : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                        }`}
                      >
                        {teacher.salaryPaid ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                        {teacher.salaryPaid ? 'PAID' : 'PENDING'}
                      </button>
                    </td>

                    <td className="p-3.5">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => handleOpenEditModal(teacher)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-blue-600 transition-colors"
                          title="Edit Faculty"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button 
                          onClick={() => handleDeleteTeacher(teacher.id)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-rose-600 transition-colors"
                          title="Delete Faculty"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-6 text-center text-slate-400 font-semibold">
                    No faculty records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT FACULTY MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-sm text-slate-800 dark:text-white">
                {editingTeacher ? 'Edit Faculty Member' : 'Add New Faculty Member'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSaveTeacher} className="p-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  value={formData.name} 
                  onChange={handleInputChange} 
                  placeholder="e.g. Prof. R.K. Sharma"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Subject *</label>
                  <input 
                    type="text" 
                    name="subject" 
                    required 
                    value={formData.subject} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Mathematics"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Assigned Class</label>
                  <input 
                    type="text" 
                    name="assignedClass" 
                    value={formData.assignedClass} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Class 10th - A"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                  <input 
                    type="text" 
                    name="phone" 
                    required={!editingTeacher} 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    placeholder="+91 9876543210"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    required={!editingTeacher} 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    placeholder="faculty@school.com"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input 
                  type="checkbox" 
                  id="salaryPaid" 
                  name="salaryPaid" 
                  checked={formData.salaryPaid} 
                  onChange={handleInputChange} 
                  className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="salaryPaid" className="font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                  Mark Monthly Salary as Paid
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold"
                >
                  Save Details
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}