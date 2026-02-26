import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentNavbar from '../components/StudentNavbar';

export default function ResourceLibrary() {
  const [resources, setResources] = useState([]);
  const [userBookmarks, setUserBookmarks] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  
  const itNumber = localStorage.getItem('itNumber');
  const userId = localStorage.getItem('userId');

  // Load resources whenever search changes
  useEffect(() => {
    const loadContent = async () => {
      setLoading(true);
      await fetchResources();
      await fetchUserBookmarks();
      setLoading(false);
    };
    loadContent();
  }, [search]);

  const fetchResources = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/resources/all?search=${search}`);
      setResources(res.data);
    } catch (err) {
      console.error("Error fetching resources:", err);
    }
  };

  const fetchUserBookmarks = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/resources/bookmarks/${userId}`);
      setUserBookmarks(res.data.map(b => b._id));
    } catch (err) {
      console.error("Bookmark fetch error", err);
    }
  };

  const handleBookmark = async (resourceId) => {
    try {
      const res = await axios.post(`http://localhost:5000/api/resources/bookmark/${resourceId}`, { userId });
      if (res.data.bookmarked) {
        setUserBookmarks([...userBookmarks, resourceId]);
      } else {
        setUserBookmarks(userBookmarks.filter(id => id !== resourceId));
      }
    } catch (err) { console.error("Bookmark error", err); }
  };

  const handleView = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/resources/view/${id}`, { itNumber });
      // You could also navigate to a detail page here if you have one
      alert("Opening resource...");
    } catch (err) { console.error("View count error", err); }
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <StudentNavbar />
      <div className="max-w-7xl mx-auto p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter">
              Wellness <span className="text-blue-600">Library</span>
            </h1>
            <p className="text-slate-500 font-medium mt-2">Find tools to help manage your student life.</p>
          </div>
          <input 
            type="text" 
            placeholder="Search by title or topic..." 
            className="border-2 border-slate-200 p-4 rounded-2xl w-full md:w-96 outline-none focus:border-blue-500 shadow-sm transition-all"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-400 font-bold uppercase tracking-widest">Loading Resources...</div>
        ) : resources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {resources.map(item => (
              <div key={item._id} className="relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                
                {/* BOOKMARK BUTTON */}
                <button 
                  onClick={() => handleBookmark(item._id)}
                  className={`absolute top-5 right-5 z-10 p-3 rounded-full shadow-md transition-all ${
                    userBookmarks.includes(item._id) ? 'bg-red-500 text-white scale-110' : 'bg-white/90 text-slate-400 hover:text-red-500 hover:bg-white'
                  }`}
                >
                  {userBookmarks.includes(item._id) ? '❤️' : '🤍'}
                </button>

                {item.imageUrl && (
                  <div className="h-52 overflow-hidden">
                    <img src={item.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="resource" />
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                      {item.resourceType}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-800 mb-3 leading-tight">{item.title}</h3>
                  <p className="text-slate-500 text-sm line-clamp-3 mb-8 font-sans">{item.description}</p>

                  {item.resourceType === 'Video' && getEmbedUrl(item.content) && (
                    <div className="aspect-video mb-6 rounded-2xl overflow-hidden shadow-inner bg-black">
                      <iframe width="100%" height="100%" src={getEmbedUrl(item.content)} frameBorder="0" allowFullScreen title="video"></iframe>
                    </div>
                  )}

                  <button 
                    onClick={() => handleView(item._id)}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition shadow-lg shadow-slate-200"
                  >
                    {item.resourceType === 'PDF' ? '📥 Download Document' : '📖 View Full Resource'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="text-6xl mb-4">🔎</div>
            <h3 className="text-xl font-bold text-slate-800">No resources found</h3>
            <p className="text-slate-500">Try adjusting your search or check back later!</p>
          </div>
        )}
      </div>
    </div>
  );
}