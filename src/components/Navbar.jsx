//import React from 'react';
import { Sun, Moon, Shield, Eye } from 'lucide-react';

export default function Navbar({ 
  userRole = 'admin', 
  viewRole, 
  setViewRole, 
  setActiveTab, 
  darkMode, 
  setDarkMode 
}) {
  return (
    <header className="h-16 bg-emerald-900 dark:bg-emerald-950 border-b border-emerald-800 dark:border-emerald-900/60 px-4 sm:px-6 flex items-center justify-between text-white sticky top-0 z-30 shrink-0">
      
      {/* LEFT SECTION: LOGO & ROLE BADGE */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold bg-rose-600 text-white uppercase shadow-sm tracking-wide">
            <Shield size={12} />
            Role: {userRole}
          </span>
        </div>
      </div>

      {/* RIGHT SECTION: ADMIN VIEW SELECTOR & THEME TOGGLE */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        
        {/* Admin View Mode Switcher */}
        {userRole === 'admin' && (
          <div className="flex items-center gap-2 bg-emerald-800/80 dark:bg-emerald-900/80 border border-emerald-700/60 px-3 py-1.5 rounded-xl shadow-inner">
            <Eye size={14} className="text-emerald-300 hidden sm:block" />
            <span className="text-[10px] font-bold text-emerald-200 hidden sm:inline">
              Admin Mode:
            </span>
            <select 
              value={viewRole} 
              onChange={e => { 
                setViewRole(e.target.value); 
                if (setActiveTab) setActiveTab('overview'); 
              }}
              className="bg-transparent text-xs font-bold outline-none text-rose-300 cursor-pointer pr-1"
            >
              <option value="admin" className="text-slate-800 bg-white">Full Admin Access</option>
              <option value="teacher" className="text-slate-800 bg-white">Teacher Portal</option>
              <option value="student" className="text-slate-800 bg-white">Student Portal</option>
              <option value="parent" className="text-slate-800 bg-white">Parent Portal</option>
            </select>
          </div>
        )}

        {/* Dark / Light Toggle */}
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="px-3 py-1.5 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 dark:bg-emerald-900/80 text-emerald-100 transition-all flex items-center gap-1.5 text-xs font-bold active:scale-95 border border-emerald-700/50"
          title="Toggle Theme"
        >
          {darkMode ? (
            <Sun size={15} className="text-amber-400" />
          ) : (
            <Moon size={15} className="text-emerald-200" />
          )}
          <span className="hidden sm:inline">{darkMode ? 'Light' : 'Dark'}</span>
        </button>

      </div>
    </header>
  );
}