import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminResourceList() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/resources/admin/all');
      setResources(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching resources:", err);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("⚠️ Are you sure? This will permanently delete the resource and all its usage data.")) {
      try {
        await axios.delete(`http://localhost:5000/api/resources/delete/${id}`);
        alert("Resource Deleted Successfully");
        fetchResources(); // Refresh the list
      } catch (err) {
        alert("Error deleting resource");
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
              Resource <span className="text-blue-600">Management</span>
            </h1>
            <p className="text-slate-500 font-medium">Manage wellness content and track student engagement.</p>
          </div>
          <Link 
            to="/admin/resources/add" 
            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg transition-all"
          >
            + Create New Resource
          </Link>
        </div>

        {/* Statistics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase">Total Resources</p>
            <h2 className="text-3xl font-black text-slate-900">{resources.length}</h2>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase">Total Student Engagements</p>
            <h2 className="text-3xl font-black text-blue-600">
              {resources.reduce((acc, curr) => acc + (curr.usageCount || 0), 0)}
            </h2>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase">Most Popular Category</p>
            <h2 className="text-3xl font-black text-emerald-600">Stress</h2>
          </div>
        </div>

        {/* Resource Table */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900 text-white text-[10px] uppercase tracking-widest">
              <tr>
                <th className="p-6">Resource Info</th>
                <th className="p-6">Type & Language</th>
                <th className="p-6">Usage Stats</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="5" className="p-20 text-center font-bold text-slate-400 animate-pulse">Loading Inventory...</td></tr>
              ) : resources.length === 0 ? (
                <tr><td colSpan="5" className="p-20 text-center font-bold text-slate-400">No resources found. Click 'Create New' to start.</td></tr>
              ) : (
                resources.map((resource) => (
                  <tr key={resource._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        {resource.imageUrl && (
                          <img src={resource.imageUrl} className="w-12 h-12 rounded-lg object-cover bg-slate-100" alt="thumb" />
                        )}
                        <div>
                          <p className="font-black text-slate-900 leading-tight">{resource.title}</p>
                          <p className="text-xs text-slate-500 mt-1">{resource.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md w-fit">{resource.resourceType}</span>
                        <span className="text-[10px] font-bold text-blue-600">{resource.language}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex flex-col">
                        <span className="text-lg font-black text-slate-900">{resource.usageCount || 0}</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Student Views</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                        resource.status === 'Published' ? 'bg-emerald-100 text-emerald-600' : 
                        resource.status === 'Draft' ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {resource.status}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex justify-center gap-2">
                        <button 
                          onClick={() => navigate(`/admin/resources/edit/${resource._id}`)}
                          className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition"
                          title="Edit"
                        >
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleDelete(resource._id)}
                          className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}