import { useState } from 'react';
import { X, Bell } from 'lucide-react';

export default function AddNoticeModal({ 
  isOpen, 
  onClose, 
  setNotices 
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [targetAudience, setTargetAudience] = useState('All'); // Added Target Audience
  const [priority, setPriority] = useState('Medium');
  const [expiryDate, setExpiryDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newNotice = {
      id: Date.now(),
      title,
      description,
      category,
      targetAudience, // 'All', 'Students', 'Teachers'
      priority,
      expiryDate,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    setNotices(prev => [newNotice, ...(Array.isArray(prev) ? prev : [])]);
    
    // Reset & Close
    setTitle('');
    setDescription('');
    setCategory('General');
    setTargetAudience('All');
    setPriority('Medium');
    setExpiryDate('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl border border-slate-100 dark:border-slate-800 shadow-2xl p-6 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Bell className="text-rose-600" size={20} />
            <h3 className="text-base font-black text-slate-800 dark:text-white">Publish Notice</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-500 mb-1 block">Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Staff Meeting at 3 PM / Exam Datesheet"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {/* Target Audience Dropdown */}
            <div>
              <label className="text-[11px] font-extrabold uppercase text-slate-500 mb-1 block">Target Audience</label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white"
              >
                <option value="All">Everyone</option>
                <option value="Teachers">Teachers Only</option>
                <option value="Students">Students Only</option>
              </select>
            </div>

            {/* Category Dropdown */}
            <div>
              <label className="text-[11px] font-extrabold uppercase text-slate-500 mb-1 block">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white"
              >
                <option value="General">General</option>
                <option value="Exams">Exams</option>
                <option value="Fees">Fees</option>
                <option value="Holidays">Holidays</option>
                <option value="Meeting">Meeting</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="text-[11px] font-extrabold uppercase text-slate-500 mb-1 block">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-2 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-500 mb-1 block">Expiry Date (Optional)</label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="text-[11px] font-extrabold uppercase text-slate-500 mb-1 block">Description *</label>
            <textarea
              required
              rows={3}
              placeholder="Write notice details here..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-600/20 active:scale-95"
            >
              Publish Notice
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}