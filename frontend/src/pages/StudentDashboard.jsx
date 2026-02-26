import React from 'react';
import { Link } from 'react-router-dom';
import StudentNavbar from '../components/StudentNavbar';

export default function StudentDashboard() {
  const userName = localStorage.getItem('userName');
  const userRole = localStorage.getItem('userRole');
  const itNumber = localStorage.getItem('itNumber'); 

  // Security Guard: Prevents non-students from accessing this view
  if (userRole !== 'student') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="p-10 text-center bg-white rounded-3xl shadow-xl border border-red-100 max-w-sm">
          <div className="text-5xl mb-4">🚫</div>
          <h2 className="text-2xl font-black text-red-600 uppercase tracking-tighter">Access Denied</h2>
          <p className="text-slate-500 mt-2 font-medium">This portal is reserved for students only.</p>
          <button 
            onClick={() => window.location.href='/login'} 
            className="mt-6 w-full bg-slate-900 text-white py-3 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-slate-800 transition"
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavbar />

      {/* --- HERO SECTION --- */}
      <header className="relative py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-10 relative z-10">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">
            Student Wellness Portal • Active Session
          </div>
          <h1 className="text-7xl font-black tracking-tighter mb-4 uppercase">
            Hello, <span className="text-blue-500">{userName || "Student"}</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
            Welcome back. Your wellness journey is tracked under ID: <span className="text-white font-bold">{itNumber}</span>
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/wellness" className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition shadow-lg shadow-blue-900/20">
              Wellness Center
            </Link>
            <Link to="/resources" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest transition">
              Explore Library
            </Link>
          </div>
        </div>
        
        {/* Animated Background Orbs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-600 opacity-20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-emerald-500 opacity-10 rounded-full blur-[100px]"></div>
      </header>

      {/* --- FEATURE GRID --- */}
      <main className="max-w-7xl mx-auto py-20 px-10">
        <div className="flex items-end justify-between mb-12 border-b border-slate-200 pb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Main Portals</h2>
            <p className="text-slate-500 font-medium font-sans">Quick access to wellness tools and academic support.</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Wellness Center Card (Mood & Goals) */}
          <Link to="/wellness" className="group">
            <div className="h-full p-10 rounded-[2.5rem] bg-white border border-slate-100 group-hover:border-emerald-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-emerald-100 transition-all duration-500">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500">🌿</div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 uppercase tracking-tight">Goals & Mood</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                Log your daily mood, set health goals, and track your history to improve your mental wellbeing.
              </p>
              <div className="mt-8 text-emerald-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                Manage Goals <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </Link>

          {/* Wellness Library Card (Resources) */}
          <Link to="/resources" className="group">
            <div className="h-full p-10 rounded-[2.5rem] bg-white border border-slate-100 group-hover:border-blue-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-blue-100 transition-all duration-500">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500">📚</div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 uppercase tracking-tight">Wellness Library</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                Discover curated articles, videos, and PDFs designed to support student mental health and academic success.
              </p>
              <div className="mt-8 text-blue-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                Open Library <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </Link>

          {/* Saved Favorites Card (Bookmarks) */}
          <Link to="/saved" className="group">
            <div className="h-full p-10 rounded-[2.5rem] bg-white border border-slate-100 group-hover:border-red-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-red-100 transition-all duration-500">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-500">❤️</div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 uppercase tracking-tight">Saved Items</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                Access your personal collection of bookmarked resources and favorite guides for offline viewing.
              </p>
              <div className="mt-8 text-red-600 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                View Favorites <span className="group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
          </Link>

        </div>
      </main>

      <footer className="bg-slate-900 py-12 text-center">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">© 2026 MERN WELLNESS PORTAL • SLIIT STUDENT SYSTEM</p>
      </footer>
    </div>
  );
}