import { useState, useEffect } from 'react';
import { Bell, Calendar } from 'lucide-react';

export default function PortalNoticeViewer({ role = 'Students' }) { 
  const [userNotices, setUserNotices] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('app_notices');
    if (saved) {
      try {
        const allNotices = JSON.parse(saved);
        const filtered = allNotices.filter(
          notice => notice.targetAudience === 'All' || notice.targetAudience === role
        );
        setUserNotices(filtered);
      } catch (e) {
        console.error("Error reading notices:", e);
      }
    }
  }, [role]);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold flex items-center gap-2">
        <Bell className="text-rose-500" size={18} /> Notice Board ({role})
      </h3>

      {userNotices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {userNotices.map((notice) => (
            <div key={notice.id} className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                  {notice.category}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar size={12} /> {notice.date}
                </span>
              </div>
              <h4 className="font-extrabold text-slate-800 dark:text-white">{notice.title}</h4>
              <p className="text-xs text-slate-500 mt-1">{notice.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-400">Koi naya notice nahi hai.</p>
      )}
    </div>
  );
}