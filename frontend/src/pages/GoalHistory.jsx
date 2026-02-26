import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentNavbar from '../components/StudentNavbar';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable'; 

export default function GoalHistory() {
  const userId = localStorage.getItem('userId');
  const itNumber = localStorage.getItem('itNumber'); // Fetch IT number from localStorage
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) fetchHistory();
  }, [userId]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/goals/archive/${userId}`);
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching archive:", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    try {
      const doc = new jsPDF();

      // 1. PDF Styling & Header
      doc.setFontSize(22);
      doc.setTextColor(16, 185, 129); // Emerald Green
      doc.text("WELLNESS JOURNEY REPORT", 14, 20);
      
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Student ID: ${userId}`, 14, 30);
      doc.text(`Student Registration Number: ${itNumber}`, 14, 25);
      doc.text(`Report Generated: ${new Date().toLocaleString()}`, 14, 35);

      // 2. Data Preparation
      const tableRows = history.map(goal => [
        new Date(goal.updatedAt).toLocaleDateString('en-GB'),
        goal.title,
        goal.category,
        goal.priority,
        "Success"
      ]);

      // 3. Generate Table using the autoTable function
      autoTable(doc, {
        startY: 45,
        head: [['Date Completed', 'Milestone', 'Category', 'Priority', 'Status']],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [16, 185, 129], fontWeight: 'bold' },
        styles: { fontSize: 9, cellPadding: 3 },
        alternateRowStyles: { fillColor: [245, 255, 250] },
      });

      // 4. Final Summary Text
      const finalY = doc.lastAutoTable.finalY + 10;
      doc.setFontSize(12);
      doc.setTextColor(50);
      doc.text(`Total Milestones Reached: ${history.length}`, 14, finalY);

      // 5. Download
      doc.save(`Wellness_Archive_${new Date().getTime()}.pdf`);
      
    } catch (error) {
      console.error("PDF Generation Failed:", error);
      alert("Error generating PDF. Please ensure all data is loaded.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <StudentNavbar />
      
      <div className="max-w-4xl mx-auto p-10">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase">
              Goal <span className="text-emerald-600">History</span>
            </h1>
            <p className="text-slate-500 font-medium mt-1">Your Registration Number: <span className="text-emerald-500 font-bold">{itNumber}</span></p>
          </div>
          
          <div className="flex gap-3">
            {history.length > 0 && (
              <button 
                onClick={downloadReport}
                className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase hover:bg-emerald-700 transition-all shadow-lg"
              >
                📥 Download PDF
              </button>
            )}
            <Link to="/wellness" className="bg-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-black text-xs uppercase">
              ← Back
            </Link>
          </div>
        </header>

        {loading ? (
          <div className="text-center py-20 text-slate-400 font-bold animate-pulse uppercase tracking-widest">
            Synchronizing Records...
          </div>
        ) : history.length > 0 ? (
          <div className="border-l-4 border-slate-200 ml-4 pl-10 space-y-8">
            {history.map((goal) => (
              <div key={goal._id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm relative group hover:shadow-md transition-all">
                {/* Timeline Dot */}
                <div className="absolute -left-[54px] top-6 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white shadow-sm group-hover:scale-125 transition-transform"></div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                      {new Date(goal.updatedAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 mt-1">{goal.title}</h3>
                  </div>
                  <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase ${
                    goal.priority === 'High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {goal.priority}
                  </span>
                </div>
                
                <div className="mt-4 flex items-center gap-2">
                  <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-md text-[9px] font-black uppercase">
                    {goal.category}
                  </span>
                  <div className="h-px flex-grow bg-slate-50"></div>
                  <span className="text-emerald-500 font-black text-[10px] uppercase">Verified Goal Achieved</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <p className="text-slate-300 font-black text-xl uppercase tracking-widest">Archive is Empty</p>
            <p className="text-slate-400 text-sm mt-2 font-medium">You haven't cleared any completed goals yet.</p>
            <Link to="/wellness" className="text-blue-500 text-xs font-black uppercase mt-6 inline-block border-b-2 border-blue-500 pb-1">Start Tracking</Link>
          </div>
        )}
      </div>
    </div>
  );
}