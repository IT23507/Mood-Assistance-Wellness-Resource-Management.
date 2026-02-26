import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function AdminEditResource() {
  const { id } = useParams(); // Gets the ID from the URL
  const navigate = useNavigate();
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    resourceType: 'Article',
    category: 'Stress',
    tags: [],
    content: '',
    imageUrl: '',
    difficulty: 'Beginner',
    language: 'English',
    status: 'Published'
  });

  // 1. Fetch existing data when page loads
  useEffect(() => {
    const fetchResource = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/resources/admin/all`);
        // Find the specific resource from the list (or create a specific GET by ID route)
        const resource = res.data.find(r => r._id === id);
        if (resource) {
          setFormData(resource);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching resource:", err);
        setLoading(false);
      }
    };
    fetchResource();
  }, [id]);

  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tagToRemove) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/resources/edit/${id}`, formData);
      alert("✅ Resource Updated Successfully!");
      navigate('/admin/resources');
    } catch (err) {
      alert("❌ Update failed: " + err.message);
    }
  };

  if (loading) return <div className="p-20 text-center font-black animate-pulse">LOADING DATA...</div>;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
              Edit <span className="text-emerald-600">Resource</span>
            </h1>
            <p className="text-slate-500 font-medium">Updating: {formData.title}</p>
          </div>
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-900 font-bold text-xs uppercase transition">
            ← Back to List
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Title & Summary</label>
              <input 
                type="text" 
                value={formData.title}
                className="w-full text-2xl font-bold border-b-2 border-slate-100 py-4 focus:border-emerald-500 outline-none transition mb-6"
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required 
              />
              <textarea 
                value={formData.description}
                className="w-full h-24 border-2 border-slate-50 p-4 rounded-2xl bg-slate-50 focus:bg-white focus:border-emerald-500 outline-none transition mb-6"
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required 
              />
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Content (Current Type: {formData.resourceType})</label>
              <textarea 
                value={formData.content}
                className="w-full h-64 border-2 border-slate-50 p-4 rounded-2xl bg-slate-50 focus:bg-white focus:border-emerald-500 outline-none transition font-mono text-sm"
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                required 
              />
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Metadata Tags</label>
              <div className="flex flex-wrap gap-2 mb-4">
                {formData.tags.map(tag => (
                  <span key={tag} className="bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-2">
                    {tag} <button type="button" onClick={() => removeTag(tag)}>×</button>
                  </span>
                ))}
              </div>
              <input 
                type="text" 
                value={tagInput}
                placeholder="Press Enter to add tags..." 
                className="w-full border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-emerald-500 transition mb-6"
                onKeyDown={handleTagKeyDown}
                onChange={(e) => setTagInput(e.target.value)}
              />
              <input 
                type="text" 
                value={formData.imageUrl}
                placeholder="Image URL" 
                className="w-full border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-emerald-500 transition"
                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Update Settings</label>
              <div className="space-y-4">
                {['resourceType', 'category', 'language', 'difficulty', 'status'].map((field) => (
                  <div key={field}>
                    <label className="text-xs font-bold text-slate-600 capitalize ml-1">{field.replace(/([A-Z])/g, ' $1')}</label>
                    <select 
                      value={formData[field]}
                      className="w-full mt-1 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-emerald-500"
                      onChange={(e) => setFormData({...formData, [field]: e.target.value})}
                    >
                      {field === 'resourceType' && ['Article', 'Video', 'PDF', 'Link'].map(opt => <option key={opt}>{opt}</option>)}
                      {field === 'category' && ['Stress', 'Anxiety', 'Motivation', 'Time Management', 'Sleep'].map(opt => <option key={opt}>{opt}</option>)}
                      {field === 'language' && ['English', 'Sinhala', 'Tamil'].map(opt => <option key={opt}>{opt}</option>)}
                      {field === 'difficulty' && ['Beginner', 'Intermediate', 'Advanced'].map(opt => <option key={opt}>{opt}</option>)}
                      {field === 'status' && ['Published', 'Draft', 'Archived'].map(opt => <option key={opt}>{opt}</option>)}
                    </select>
                  </div>
                ))}
              </div>
              <button type="submit" className="w-full mt-8 bg-emerald-600 text-white py-4 rounded-2xl font-black uppercase hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all">
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}