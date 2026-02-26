import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // New State for Search
  const [error, setError] = useState(null);
  const role = localStorage.getItem('userRole');

  useEffect(() => {
    if (role === 'admin') {
      axios.get('http://localhost:5000/api/auth/users')
        .then(res => setUsers(res.data))
        .catch(err => setError("Failed to fetch users."));

      axios.get('http://localhost:5000/api/resources/admin/all')
        .then(res => setResources(res.data))
        .catch(err => console.log("Resources fetch failed"));
    }
  }, [role]);

  // --- SEARCH LOGIC ---
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/api/auth/users/${id}`);
        setUsers(users.filter(user => user._id !== id));
      } catch (err) {
        alert("Error deleting user");
      }
    }
  };

  if (role !== 'admin') {
    return <div className="p-10 text-red-600 font-bold text-center text-2xl">Access Denied!</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto p-10">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
              Admin <span className="text-red-600">Console</span>
            </h1>
            <p className="text-slate-500 font-medium">System overview and user management.</p>
          </div>
          
          {/* SEARCH INPUT */}
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="w-full pl-10 pr-4 py-3 rounded-2xl border-2 border-slate-200 outline-none focus:border-red-500 transition-all shadow-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute left-4 top-3.5 opacity-30">🔍</span>
          </div>
        </header>

        {/* --- STATS ROW --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Users</p>
            <h2 className="text-3xl font-black text-slate-900">{users.length}</h2>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Wellness Resources</p>
            <h2 className="text-3xl font-black text-blue-600">{resources.length}</h2>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Engagements</p>
            <h2 className="text-3xl font-black text-emerald-600">
              {resources.reduce((acc, curr) => acc + (curr.usageCount || 0), 0)}
            </h2>
          </div>
          <div className="bg-red-600 p-6 rounded-3xl shadow-lg text-white text-center">
             <Link to="/admin/resources" className="text-xs font-black uppercase hover:underline">Manage Resources →</Link>
          </div>
        </div>

        {/* --- USER TABLE --- */}
        <div className="bg-white shadow-xl rounded-[2.5rem] overflow-hidden border border-slate-100">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest">
              <tr>
                <th className="p-6">User Name</th>
                <th className="p-6">Email Address</th>
                <th className="p-6">Role</th>
                <th className="p-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredUsers.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50/50 transition">
                  <td className="p-6 uppercase font-bold text-slate-700 text-sm">{user.name}</td>
                  <td className="p-6 text-blue-500 font-medium text-sm">{user.email}</td>
                  <td className="p-6">
                    <span className={user.role === 'admin' 
                      ? "bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-[10px] font-black uppercase" 
                      : "bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase"}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-6 text-center">
                    <button 
                      onClick={() => deleteUser(user._id)}
                      className="bg-red-50 text-red-500 px-4 py-2 rounded-xl hover:bg-red-500 hover:text-white transition duration-300 text-xs font-black uppercase"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="p-20 text-center text-slate-400 font-bold">
              {searchTerm ? `No results found for "${searchTerm}"` : "No users in system."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}