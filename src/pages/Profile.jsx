import React from 'react';
import { useCart } from '../context/CartContext';
import { Mail, ShieldCheck, MapPin, Package, CreditCard, Award } from 'lucide-react';

export default function Profile() {
  const { history } = useCart();
  const user = {
    name: "Alex Rivera",
    email: "alex.rivera@modernshop.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    role: "Premium Member",
    location: "New York, USA"
  };

  const totalSpent = history.reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="max-w-5xl mx-auto p-8 lg:p-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-blue-600 p-2 rounded-xl text-white">
          <Award size={24} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">My Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm text-center">
            <img src={user.avatar} className="w-32 h-32 rounded-[2.5rem] bg-blue-50 mx-auto mb-6 border-4 border-white shadow-md" alt="Profile" />
            <h2 className="text-2xl font-black text-slate-900">{user.name}</h2>
            <p className="text-blue-600 font-bold text-sm mb-6">{user.role}</p>
            <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-sm hover:bg-black transition-all shadow-lg shadow-slate-200">
              Edit Settings
            </button>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-5">
            <div className="flex items-center gap-4 text-slate-600">
              <div className="p-2 bg-slate-50 rounded-lg"><Mail size={18} /></div>
              <span className="text-sm font-bold">{user.email}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-600">
              <div className="p-2 bg-slate-50 rounded-lg"><MapPin size={18} /></div>
              <span className="text-sm font-bold">{user.location}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-600">
              <div className="p-2 bg-slate-50 rounded-lg"><ShieldCheck size={18} /></div>
              <span className="text-sm font-bold">Identity Verified</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-blue-600 p-10 rounded-[3rem] text-white shadow-xl shadow-blue-100">
              <Package className="mb-4 opacity-40" size={40} />
              <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-1">Total Orders</p>
              <h4 className="text-4xl font-black">{history.length}</h4>
            </div>
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-xl shadow-slate-200">
              <CreditCard className="mb-4 opacity-40" size={40} />
              <p className="text-xs font-black uppercase tracking-widest opacity-70 mb-1">Lifetime Spend</p>
              <h4 className="text-4xl font-black">₹{Math.round(totalSpent).toLocaleString()}</h4>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8">Quick Settings</h3>
            <div className="space-y-4">
              {['Two-Factor Auth', 'Order Notifications', 'Marketing Emails'].map((item) => (
                <div key={item} className="flex justify-between items-center p-5 bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-slate-200 transition-all">
                  <span className="font-bold text-slate-700">{item}</span>
                  <div className="w-12 h-7 bg-blue-600 rounded-full relative">
                    <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}