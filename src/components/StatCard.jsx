import React from 'react';

export default function StatCard({ title, value, icon: Icon, bg }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`₹{bg} p-3 rounded-xl shadow-md`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  );
}