import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function StudentNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.clear();
      window.location.href = '/login'; // Force full reload to reset all app states
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 h-20 flex items-center justify-between px-10 sticky top-0 z-[100] transition-all">
      {/* Branding */}
      <div className="text-2xl font-black tracking-tighter uppercase">
        <Link to="/student-dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
          <span className="text-blue-600">Wellness</span>Portal
        </Link>
      </div>

      {/* Navigation - Hidden on Mobile, Flex on Large Screens */}
      <div className="flex items-center gap-10">
        <div className="hidden lg:flex gap-10 text-[10px] uppercase tracking-[0.25em] font-black text-slate-400">
          <Link to="/student-dashboard" className="hover:text-slate-900 transition">Home</Link>
          <Link to="/resources" className="hover:text-blue-600 transition">Library</Link>
          <Link to="/wellness" className="hover:text-emerald-600 transition">Goal Tracker</Link>
          
          {/* Specialized Saved Link */}
          <Link to="/saved" className="text-slate-900 hover:text-red-500 transition flex items-center gap-2 border-l border-slate-200 pl-10">
            <span className="text-xs">❤️</span> Favorites
          </Link>
        </div>

        {/* Action: Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-500 border border-red-100 hover:bg-red-500 hover:text-white px-6 py-2 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest shadow-sm"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}