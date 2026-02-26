import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminStats() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/resources/all').then(res => setStats(res.data));
  }, []);

  return (
    <div className="p-10">
      <h2 className="text-2xl font-black mb-6 uppercase">Resource Performance</h2>
      <table className="w-full bg-white rounded-2xl overflow-hidden shadow-sm">
        <thead className="bg-slate-900 text-white">
          <tr>
            <th className="p-4 text-left">Resource Title</th>
            <th className="p-4 text-left">Category</th>
            <th className="p-4 text-center">Total Views</th>
          </tr>
        </thead>
        <tbody>
          {stats.map(res => (
            <tr key={res._id} className="border-b border-slate-100 hover:bg-slate-50">
              <td className="p-4 font-bold">{res.title}</td>
              <td className="p-4 text-slate-500">{res.category}</td>
              <td className="p-4 text-center">
                <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full font-black">
                   {res.usageCount} Students
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}