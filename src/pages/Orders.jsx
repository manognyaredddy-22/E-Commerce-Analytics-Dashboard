import React from 'react';
import { useCart } from '../context/CartContext';
import { Package, ChevronRight, Clock } from 'lucide-react';

export default function Orders() {
  const { history } = useCart();

  return (
    <div className="max-w-4xl mx-auto p-8 lg:p-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-slate-900 p-2 rounded-xl text-white">
          <Clock size={24} />
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Order History</h1>
      </div>
      
      {history.length === 0 ? (
        <div className="bg-white p-24 rounded-[3rem] text-center border border-slate-100 shadow-sm">
          <Package size={64} className="mx-auto mb-6 text-slate-200" />
          <p className="text-slate-400 font-bold text-xl mb-6">No orders found yet.</p>
          <a href="/" className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold">Start Shopping</a>
        </div>
      ) : (
        <div className="space-y-8">
          {history.map((order) => (
            <div key={order.id} className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 border-b border-slate-50 pb-8 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {order.id}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-2">{order.date}</h3>
                </div>
                <div className="bg-slate-900 text-white px-8 py-4 rounded-[1.5rem] text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Paid Total</p>
                  <p className="text-2xl font-black">₹{Math.round(order.total).toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 bg-slate-50 rounded-[1.5rem] border border-transparent hover:border-blue-100 hover:bg-white transition-all group">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 shadow-sm">
                      <ChevronRight size={18} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-800 truncate">{item["Product Name"]}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{item.Category} • ₹{Math.round(item.Sales)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}