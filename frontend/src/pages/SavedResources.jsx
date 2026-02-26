import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentNavbar from '../components/StudentNavbar';

export default function SavedResources() {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');
  const itNumber = localStorage.getItem('itNumber');

  useEffect(() => {
    fetchSavedResources();
  }, []);

  const fetchSavedResources = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/resources/bookmarks/${userId}`);
      setSavedItems(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching saved resources", err);
      setLoading(false);
    }
  };

  const removeBookmark = async (resourceId) => {
    try {
      await axios.post(`http://localhost:5000/api/resources/bookmark/${resourceId}`, { userId });
      // Remove from UI immediately
      setSavedItems(savedItems.filter(item => item._id !== resourceId));
    } catch (err) {
      alert("Error removing bookmark");
    }
  };

  const handleView = async (id) => {
    await axios.post(`http://localhost:5000/api/resources/view/${id}`, { itNumber });
    alert("Recording view analytics...");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavbar />
      <div className="max-w-7xl mx-auto p-10">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
            My <span className="text-red-500">Saved</span> Resources
          </h1>
          <p className="text-slate-500 font-medium">Your personal collection of wellness materials.</p>
        </header>

        {loading ? (
          <div className="text-center p-20 font-bold text-slate-400 animate-pulse text-xl uppercase">Loading your library...</div>
        ) : savedItems.length === 0 ? (
          <div className="bg-white p-20 rounded-[3.5rem] text-center border-2 border-dashed border-slate-200 shadow-inner">
            <span className="text-6xl block mb-6">📂</span>
            <p className="text-slate-400 text-lg font-bold">You haven't bookmarked any resources yet.</p>
            <p className="text-slate-300 text-sm mt-2">Go to the Wellness Library to add your favorites!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {savedItems.map(item => (
              <div key={item._id} className="relative bg-white rounded-[2.5rem] overflow-hidden shadow-md border border-slate-100 hover:shadow-2xl transition-all">
                
                {/* UNBOOKMARK BUTTON */}
                <button 
                  onClick={() => removeBookmark(item._id)}
                  className="absolute top-5 right-5 z-10 p-3 bg-red-500 text-white rounded-full shadow-lg hover:scale-110 transition"
                  title="Remove from Saved"
                >
                  ❤️
                </button>

                {item.imageUrl && <img src={item.imageUrl} className="w-full h-40 object-cover" alt="thumb" />}
                
                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                      {item.resourceType}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 leading-tight mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-xs line-clamp-2 mb-6">{item.description}</p>

                  <button 
                    onClick={() => handleView(item._id)}
                    className="w-full bg-slate-900 text-white py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition shadow-lg"
                  >
                    Open Resource
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}