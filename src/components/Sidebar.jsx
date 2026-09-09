//import React from 'react';
import { 
  LayoutDashboard, Users, UserCheck, Wallet, Bell, 
  CalendarCheck, FileSpreadsheet, Clock, Library, 
  CreditCard, MessageSquare, ChevronLeft, ChevronRight, 
  LogOut, User, Settings 
} from 'lucide-react';

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  viewRole,
  activeTab,
  setActiveTab,
  userEmail,
  userRole,
  handleLogout
}) {
  const getNavItems = () => {
    if (viewRole === 'admin') {
      return [
        { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'students', label: 'Students', icon: Users },
        { id: 'teachers', label: 'Faculty', icon: UserCheck },
        { id: 'accounts', label: 'Accounts', icon: Wallet },
        { id: 'notices', label: 'Notices', icon: Bell },
        { id: 'settings', label: 'Settings', icon: Settings }
      ];
    } else if (viewRole === 'teacher') {
      return [
        { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
        { id: 'timetable', label: 'Schedule', icon: Clock }, // Added weekly schedule tab
        { id: 'gradebook', label: 'Gradebook', icon: FileSpreadsheet }
      ];
    } else if (viewRole === 'student') {
      return [
        { id: 'overview', label: 'Portal', icon: LayoutDashboard },
        { id: 'timetable', label: 'Timetable', icon: Clock },
        { id: 'library', label: 'Library', icon: Library }
      ];
    } else if (viewRole === 'parent') {
      return [
        { id: 'overview', label: 'Portal', icon: LayoutDashboard },
        { id: 'feepay', label: 'Fee Pay', icon: CreditCard },
        { id: 'messages', label: 'Chat', icon: MessageSquare }
      ];
    }
    return [];
  };

  return (
    <aside className={`${sidebarOpen ? 'w-56' : 'w-16'} bg-emerald-900 dark:bg-emerald-950 border-r border-emerald-800 dark:border-emerald-900 transition-all duration-300 flex flex-col text-white shrink-0 h-screen relative select-none`}>
      
      {/* HEADER SECTION - FIXED COLLAPSED LOGO */}
      <div className={`h-14 flex items-center border-b border-emerald-800 dark:border-emerald-900 px-3 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
        <div className="flex items-center gap-2 overflow-hidden">
          {/* LOGO 'E' ALWAYS VISIBLE */}
          <div className="w-8 h-8 rounded-lg bg-rose-600 text-white font-bold flex items-center justify-center shrink-0 shadow-md text-sm">
            E
          </div>
          {sidebarOpen && <span className="font-bold text-sm tracking-wide truncate">EduPulse</span>}
        </div>

        {/* EXPAND/COLLAPSE TOGGLE BUTTON */}
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)} 
          className={`p-1.5 rounded-lg bg-emerald-800/80 hover:bg-rose-600 text-emerald-100 hover:text-white transition-all shadow-sm shrink-0 ${
            !sidebarOpen ? 'absolute -right-3 top-4 bg-rose-600 text-white rounded-full p-1 shadow-lg z-20 border border-emerald-900' : ''
          }`}
          title={sidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={14} />}
        </button>
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {getNavItems().map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={!sidebarOpen ? item.label : ''}
              className={`w-full flex items-center gap-2.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive 
                  ? 'bg-rose-600 text-white shadow-md font-bold' 
                  : 'text-emerald-100 hover:bg-emerald-800/60'
              } ${sidebarOpen ? 'px-3 justify-start' : 'justify-center px-0'}`}
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* USER INFO & LOGOUT */}
      <div className="p-2 border-t border-emerald-800 dark:border-emerald-900 space-y-2">
        {sidebarOpen && (
          <div className="px-2.5 py-1.5 rounded-xl bg-emerald-800/80 dark:bg-emerald-900/50 flex items-center gap-2 overflow-hidden">
            <User size={14} className="text-emerald-300 shrink-0" />
            <div className="overflow-hidden">
              <p className="text-[10px] font-bold truncate text-emerald-100">{userEmail}</p>
              <p className="text-[8px] uppercase font-extrabold text-rose-300">{userRole}</p>
            </div>
          </div>
        )}
        
        <button
          onClick={handleLogout}
          title="Logout"
          className={`w-full flex items-center gap-2.5 py-2.5 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 active:scale-95 transition-all shadow-sm ${
            sidebarOpen ? 'px-3 justify-start' : 'justify-center px-0'
          }`}
        >
          <LogOut size={18} className="shrink-0" />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>

    </aside>
  );
}