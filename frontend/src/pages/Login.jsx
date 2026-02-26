import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      
      console.log("Login Response:", res.data);

      // 1. Save data to localStorage (Ensure keys match other components)
      localStorage.setItem('userRole', res.data.role);
      localStorage.setItem('userName', res.data.name);
      localStorage.setItem('userEmail', res.data.email);
      localStorage.setItem('userId', res.data.userId);     // Crucial for SavedResources.jsx
      localStorage.setItem('itNumber', res.data.itNumber); // Crucial for ResourceLibrary.jsx

      // 2. NAVIGATE based on role
      if (res.data.role === 'admin') {
        window.location.href = '/admin-dashboard'; 
      } else {
        window.location.href = '/student-dashboard';
      }
    } catch (err) {
      const errorMsg = err.response?.data?.msg || "Login failed! Please check your credentials.";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-6">
      <div className="w-full max-w-md">
        {/* Decorative Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
            Wellness <span className="text-blue-600">Portal</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2">Sign in to access your SLIIT wellness tools.</p>
        </div>

        {/* Login Card */}
        <form 
          onSubmit={handleLogin} 
          className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col gap-6"
        >
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="it21xxxxxx@my.sliit.lk" 
                className="w-full bg-slate-50 border-2 border-slate-50 p-4 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all font-medium" 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-slate-50 border-2 border-slate-50 p-4 rounded-2xl focus:bg-white focus:border-blue-500 outline-none transition-all" 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full bg-slate-900 text-white py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg hover:shadow-blue-200 hover:bg-blue-600 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>

          <div className="text-center mt-2">
            <p className="text-sm text-slate-400 font-medium">
              Don't have an account? {' '}
              <a href="/register" className="text-blue-600 font-bold hover:underline">Register</a>
            </p>
          </div>
        </form>

        {/* Simple Footer */}
        <p className="text-center mt-8 text-[10px] text-slate-400 font-black uppercase tracking-widest">
          SLIIT Student Wellness System • 2026
        </p>
      </div>
    </div>
  );
}