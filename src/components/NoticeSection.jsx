import { useState, useMemo } from 'react';
import { 
  Bell, 
  Plus, 
  Trash2, 
  AlertCircle, 
  Calendar, 
  Tag, 
  Search, 
  Filter, 
  Clock,
  Users,
  X,
  Globe,
  UserCheck
} from 'lucide-react';
import { api } from '../api';

export default function NoticeSection({ 
  notices = [], 
  setNotices = () => {}
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterAudience, setFilterAudience] = useState('All');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  
  // New Notice Form State
  const [newNotice, setNewNotice] = useState({
    title: '',
    description: '',
    category: 'General',
    priority: 'Low',
    audienceScope: 'all', // 'all' (Broadcast Everyone) OR 'specific' (Role Wise)
    targetAudience: 'Teachers', // Default for specific role
    expiryDate: ''
  });

  // Handle Publish Form Submit - persists to the backend (MongoDB) so it
  // survives a page refresh, instead of only living in localStorage.
  const handlePublishNotice = async (e) => {
    e.preventDefault();

    if (!newNotice.title.trim() || !newNotice.description.trim()) {
      alert('Please title aur description enter karein!');
      return;
    }

    // Determine target audience based on scope selection
    const finalTargetAudience = newNotice.audienceScope === 'all' ? 'All' : newNotice.targetAudience;

    try {
      const created = await api.createNotice({
        title: newNotice.title.trim(),
        description: newNotice.description.trim(),
        category: newNotice.category,
        priority: newNotice.priority,
        targetAudience: finalTargetAudience,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        expiryDate: newNotice.expiryDate || null,
      });

      setNotices(prev => [created, ...(Array.isArray(prev) ? prev : [])]);

      // Auto-reset filters taaki naya notice immediately screen par visible ho jaye
      setSearchQuery('');
      setFilterCategory('All');
      setFilterPriority('All');
      setFilterAudience('All');

      // Reset Form State & Close Modal
      setNewNotice({
        title: '',
        description: '',
        category: 'General',
        priority: 'Low',
        audienceScope: 'all',
        targetAudience: 'Teachers',
        expiryDate: ''
      });
      setShowModal(false);
    } catch (err) {
      alert(`Notice save nahi ho paya: ${err.message}`);
    }
  };

  // Delete Notice Handler - persists to the backend
  const handleDeleteNotice = async (id) => {
    if (window.confirm('Kya aap is notice ko delete karna chahte hain?')) {
      try {
        await api.deleteNotice(id);
        setNotices(prev => Array.isArray(prev) ? prev.filter(notice => (notice._id || notice.id) !== id) : []);
      } catch (err) {
        alert(`Notice delete nahi ho paya: ${err.message}`);
      }
    }
  };

  // Filtered Notices Logic
  const filteredNotices = useMemo(() => {
    const safeNotices = Array.isArray(notices) ? notices : [];
    
    return safeNotices.filter(notice => {
      const matchesSearch = 
        (notice.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (notice.description || '').toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = filterCategory === 'All' || notice.category === filterCategory;
      const matchesPriority = filterPriority === 'All' || notice.priority === filterPriority;
      
      // Filter logic fix: Filter 'All' selects everything, OR notice target matches filter selection
      const matchesAudience = 
        filterAudience === 'All' || 
        notice.targetAudience === filterAudience || 
        notice.targetAudience === 'All';

      return matchesSearch && matchesCategory && matchesPriority && matchesAudience;
    });
  }, [notices, searchQuery, filterCategory, filterPriority, filterAudience]);

  // Badges Styling
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200 dark:border-rose-900';
      case 'Medium':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-900';
      default:
        return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  const getAudienceBadge = (audience) => {
    switch (audience) {
      case 'Teachers':
        return 'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'Students':
        return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
      case 'Parents':
        return 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border-amber-200 dark:border-amber-800';
      default:
        return 'bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400 border-purple-200 dark:border-purple-800';
    }
  };

  return (
    <div className="space-y-6">

      {/* HEADER & ACTION BUTTON */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
            <Bell className="text-rose-500" size={22} />
            Notice Management
          </h2>
          <p className="text-xs font-semibold text-slate-400 mt-0.5">
            Broadcast announcements to Students, Teachers, Parents, or Everyone
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-600/20 active:scale-95 transition-all cursor-pointer"
        >
          <Plus size={16} /> Publish New Notice
        </button>
      </div>

      {/* SEARCH & FILTERS BAR */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search title or content..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:border-rose-500 text-slate-800 dark:text-white"
          />
        </div>

        {/* Filters Wrapper */}
        <div className="grid grid-cols-3 gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-xl">
            <Users size={13} className="text-slate-400 flex-shrink-0" />
            <select
              value={filterAudience}
              onChange={(e) => setFilterAudience(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none w-full"
            >
              <option value="All" className="dark:bg-slate-900">All Audience</option>
              <option value="Teachers" className="dark:bg-slate-900">Teachers Only</option>
              <option value="Students" className="dark:bg-slate-900">Students Only</option>
              <option value="Parents" className="dark:bg-slate-900">Parents Only</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-xl">
            <Tag size={13} className="text-slate-400 flex-shrink-0" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none w-full"
            >
              <option value="All" className="dark:bg-slate-900">All Categories</option>
              <option value="General" className="dark:bg-slate-900">General</option>
              <option value="Exams" className="dark:bg-slate-900">Exams</option>
              <option value="Fees" className="dark:bg-slate-900">Fees</option>
              <option value="Holidays" className="dark:bg-slate-900">Holidays</option>
              <option value="Meeting" className="dark:bg-slate-900">Meeting</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1.5 rounded-xl">
            <Filter size={13} className="text-slate-400 flex-shrink-0" />
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-700 dark:text-slate-300 focus:outline-none w-full"
            >
              <option value="All" className="dark:bg-slate-900">All Priority</option>
              <option value="High" className="dark:bg-slate-900">High</option>
              <option value="Medium" className="dark:bg-slate-900">Medium</option>
              <option value="Low" className="dark:bg-slate-900">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* NOTICES LIST / GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice) => (
            <div
              key={notice._id || notice.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-slate-200 dark:hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group relative"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${getAudienceBadge(notice.targetAudience)}`}>
                      {notice.targetAudience === 'All' ? 'Everyone' : notice.targetAudience || 'Everyone'}
                    </span>

                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${getPriorityBadge(notice.priority)}`}>
                      {notice.priority || 'Low'} Priority
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                      {notice.category || 'General'}
                    </span>
                    <button
                      onClick={() => handleDeleteNotice(notice._id || notice.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition-all"
                      title="Delete Notice"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-slate-800 dark:text-white leading-snug">
                  {notice.title}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium line-clamp-3 leading-relaxed">
                  {notice.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                <div className="flex items-center gap-1">
                  <Calendar size={13} className="text-slate-400" />
                  <span>Posted: {notice.date || 'Today'}</span>
                </div>

                {notice.expiryDate && (
                  <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                    <Clock size={13} />
                    <span>Expires: {notice.expiryDate}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <AlertCircle size={32} className="mx-auto text-slate-300 dark:text-slate-700 mb-2" />
            <p className="text-xs font-bold text-slate-400">No notices found matching the filters.</p>
          </div>
        )}
      </div>

      {/* PUBLISH NOTICE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative animate-in fade-in zoom-in-95">
            
            <div className="flex justify-between items-center border-b pb-3 dark:border-slate-800">
              <h3 className="text-base font-black text-slate-800 dark:text-white flex items-center gap-2">
                <Bell size={18} className="text-rose-500" /> Publish New Notice
              </h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handlePublishNotice} className="space-y-4">
              
              {/* Notice Title */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Notice Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Mid-Term Examination Schedule Out"
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* AUDIENCE SELECTION (CASE 1 vs CASE 2) */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">Target Audience Scope</label>
                
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {/* Case 1 Option */}
                  <button
                    type="button"
                    onClick={() => setNewNotice({ ...newNotice, audienceScope: 'all' })}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2 transition-all ${
                      newNotice.audienceScope === 'all'
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Globe size={16} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold">Broadcast All</p>
                      <p className="text-[10px] font-normal opacity-80">Visible to Everyone (Students, Teachers, Parents)</p>
                    </div>
                  </button>

                  {/* Case 2 Option */}
                  <button
                    type="button"
                    onClick={() => setNewNotice({ ...newNotice, audienceScope: 'specific' })}
                    className={`p-3 rounded-xl border text-left flex items-start gap-2 transition-all ${
                      newNotice.audienceScope === 'specific'
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 font-bold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <UserCheck size={16} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-extrabold">Target Specific</p>
                      <p className="text-[10px] font-normal opacity-80">Visible only to selected role</p>
                    </div>
                  </button>
                </div>

                {/* Specific Role Selector Dropdown */}
                {newNotice.audienceScope === 'specific' && (
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                    <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">Select Target Role:</label>
                    <select
                      value={newNotice.targetAudience}
                      onChange={(e) => setNewNotice({ ...newNotice, targetAudience: e.target.value })}
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-800 dark:text-white focus:outline-none"
                    >
                      <option value="Teachers">Teachers Only</option>
                      <option value="Students">Students Only</option>
                      <option value="Parents">Parents Only</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Category, Priority & Expiry Date */}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={newNotice.category}
                    onChange={(e) => setNewNotice({ ...newNotice, category: e.target.value })}
                    className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white"
                  >
                    <option value="General">General</option>
                    <option value="Exams">Exams</option>
                    <option value="Fees">Fees</option>
                    <option value="Holidays">Holidays</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Priority</label>
                  <select
                    value={newNotice.priority}
                    onChange={(e) => setNewNotice({ ...newNotice, priority: e.target.value })}
                    className="w-full px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={newNotice.expiryDate}
                    onChange={(e) => setNewNotice({ ...newNotice, expiryDate: e.target.value })}
                    className="w-full px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">Content / Description *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Write full announcement details here..."
                  value={newNotice.description}
                  onChange={(e) => setNewNotice({ ...newNotice, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-md shadow-rose-600/20 active:scale-95 transition-all"
                >
                  Publish Notice
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}