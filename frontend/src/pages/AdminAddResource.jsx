import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminAddResource() {
    const navigate = useNavigate();
    const [tagInput, setTagInput] = useState('');
    const [loading, setLoading] = useState(false); // Added loading state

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

    // Handle Tag Creation (Enter Key)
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
        setLoading(true);
        try {
            // URL matches the route we just added in server.js
            await axios.post('http://localhost:5000/api/resources/add', formData);
            alert("✅ Resource Published Successfully!");
            navigate('/admin/resources'); // Navigate to the list view after success
        } catch (err) {
            console.error(err);
            alert("❌ Error: " + (err.response?.data?.msg || "Failed to save resource"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
                            Resource <span className="text-blue-600">Creator</span>
                        </h1>
                        <p className="text-slate-500 font-medium font-sans">Add new wellness materials for the SLIIT community.</p>
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="text-slate-400 hover:text-slate-900 font-bold text-xs uppercase transition"
                    >
                        ← Cancel & Exit
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content Area (Left 2 Columns) */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">General Information</label>

                            <input
                                type="text"
                                placeholder="Resource Title (e.g., Dealing with Exam Anxiety)"
                                className="w-full text-2xl font-bold border-b-2 border-slate-100 py-4 focus:border-blue-500 outline-none transition mb-6"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />

                            <textarea
                                placeholder="Brief summary for the student preview card..."
                                className="w-full h-24 border-2 border-slate-50 p-4 rounded-2xl bg-slate-50 focus:bg-white focus:border-blue-500 outline-none transition mb-6 font-sans"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                            />

                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Detailed Content (Article Text or External URL)</label>
                            <textarea
                                placeholder="Type your article here or paste a YouTube/PDF URL..."
                                className="w-full h-64 border-2 border-slate-50 p-4 rounded-2xl bg-slate-50 focus:bg-white focus:border-blue-500 outline-none transition font-sans text-sm"
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                required
                            />
                        </div>

                        {/* Tags & Imagery */}
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Metadata & Discoverability</label>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {formData.tags.map(tag => (
                                    <span key={tag} className="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-2">
                                        {tag} <button type="button" onClick={() => removeTag(tag)}>×</button>
                                    </span>
                                ))}
                            </div>

                            <input
                                type="text"
                                value={tagInput}
                                placeholder="Add tags (e.g., #SLIIT, #Exams) - Press Enter"
                                className="w-full border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500 transition mb-6"
                                onKeyDown={handleTagKeyDown}
                                onChange={(e) => setTagInput(e.target.value)}
                            />

                            <input
                                type="text"
                                placeholder="Cover Image URL (Unsplash or direct link)"
                                className="w-full border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500 transition"
                                value={formData.imageUrl}
                                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* Sidebar Settings (Right 1 Column) */}
                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
                            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Resource Settings</label>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-slate-600 ml-1">Type</label>
                                    <select 
                                        className="w-full mt-1 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500"
                                        value={formData.resourceType}
                                        onChange={(e) => setFormData({ ...formData, resourceType: e.target.value })}>
                                        <option value="Article">Article</option>
                                        <option value="Video">Video</option>
                                        <option value="PDF">PDF</option>
                                        <option value="Link">Link</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-xs font-bold text-slate-600 ml-1">Category</label>
                                    <select 
                                        className="w-full mt-1 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                                        <option value="Stress">Stress</option>
                                        <option value="Anxiety">Anxiety</option>
                                        <option value="Motivation">Motivation</option>
                                        <option value="Time Management">Time Management</option>
                                        <option value="Sleep">Sleep</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-xs font-bold text-slate-600 ml-1">Language</label>
                                    <select 
                                        className="w-full mt-1 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500"
                                        value={formData.language}
                                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}>
                                        <option value="English">English</option>
                                        <option value="Sinhala">Sinhala</option>
                                        <option value="Tamil">Tamil</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-xs font-bold text-slate-600 ml-1">Difficulty</label>
                                    <select 
                                        className="w-full mt-1 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500"
                                        value={formData.difficulty}
                                        onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}>
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-xs font-bold text-slate-600 ml-1">Status</label>
                                    <select 
                                        className="w-full mt-1 border-2 border-slate-100 p-3 rounded-xl outline-none focus:border-blue-500"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                                        <option value="Published">Published</option>
                                        <option value="Draft">Draft</option>
                                        <option value="Archived">Archived</option>
                                    </select>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full mt-8 bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all ${loading ? 'opacity-50' : ''}`}
                            >
                                {loading ? 'Saving...' : 'Publish Resource'}
                            </button>
                        </div>

                        {/* Preview Box */}
                        <div className="bg-slate-900 text-white p-6 rounded-[2rem] shadow-xl">
                            <h4 className="text-xs font-black text-blue-400 uppercase mb-2">Technical Tip</h4>
                            <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                                Ensure YouTube links are in long format: <br />
                                <span className="text-blue-300 font-mono">youtube.com/watch?v=...</span>
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}