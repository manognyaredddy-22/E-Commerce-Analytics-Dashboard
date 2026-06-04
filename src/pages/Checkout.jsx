import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Wallet, Truck, CheckCircle2, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Checkout() {
  const { cart, total, confirmOrder } = useCart();
  const navigate = useNavigate();
  const [isFinished, setIsFinished] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleSubmit = (e) => {
    e.preventDefault();
    confirmOrder();
    setIsFinished(true);
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center animate-in fade-in zoom-in duration-500">
        <div className="bg-emerald-100 p-8 rounded-full mb-6 text-emerald-600 shadow-xl shadow-emerald-100/50">
          <CheckCircle2 size={64} strokeWidth={2.5} />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">Payment Received!</h2>
        <p className="text-slate-500 mb-10 max-w-xs text-lg mx-auto">Your premium workspace upgrades are officially on the way.</p>
        <div className="flex gap-4 justify-center">
          <Link to="/orders" className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center gap-2">
            View History <ChevronRight size={18}/>
          </Link>
          <Link to="/" className="bg-slate-100 text-slate-600 px-10 py-4 rounded-2xl font-black hover:bg-slate-200 transition-all">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8 lg:p-12 text-left animate-in fade-in duration-700">
      <Link to="/cart" className="inline-flex items-center gap-2 text-slate-400 font-bold mb-10 hover:text-blue-600 transition-all group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Return to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Checkout Forms */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-8">
          
          {/* Section 1: Shipping */}
          <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight">
              <Truck className="text-blue-600" /> Shipping Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1 tracking-widest">Recipient Full Name</label>
                <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-slate-700" placeholder="e.g. Alex Rivera" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1 tracking-widest">Delivery Address</label>
                <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-slate-700" placeholder="123 Modern Avenue, Suite 400" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1 tracking-widest">City</label>
                <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-slate-700" placeholder="New York" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 ml-1 tracking-widest">Zip Code</label>
                <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-slate-700" placeholder="10001" />
              </div>
            </div>
          </section>

          {/* Section 2: Payment */}
          <section className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 tracking-tight">
              <CreditCard className="text-blue-600" /> Payment Selection
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { id: 'card', name: 'Credit Card', icon: CreditCard },
                { id: 'upi', name: 'UPI / Wallet', icon: Wallet },
                { id: 'cod', name: 'Cash on Delivery', icon: Truck },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all ₹{
                    paymentMethod === method.id 
                    ? 'border-blue-600 bg-blue-50/50 text-blue-600 shadow-lg shadow-blue-100/50' 
                    : 'border-slate-50 bg-slate-50 text-slate-400 grayscale'
                  }`}
                >
                  <method.icon size={28} />
                  <span className="font-black text-[10px] uppercase tracking-widest">{method.name}</span>
                </button>
              ))}
            </div>
            
            {paymentMethod === 'card' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold" placeholder="Card Number: 0000 0000 0000 0000" />
                <div className="grid grid-cols-2 gap-4">
                  <input required type="text" className="p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold" placeholder="Exp: MM/YY" />
                  <input required type="password" size="3" className="p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none font-bold" placeholder="CVV" />
                </div>
              </div>
            )}
          </section>
          
          <button type="submit" className="w-full bg-blue-600 text-white py-7 rounded-[2.5rem] font-black text-2xl hover:bg-blue-700 shadow-2xl shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-4">
            Authorize Payment — ₹{Math.round(total).toLocaleString()}
          </button>
        </form>

        {/* Sidebar Summary */}
        <aside className="lg:col-span-1">
          <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl shadow-blue-100/10 sticky top-32">
            <h2 className="text-xl font-black mb-8 tracking-tight">Final Summary</h2>
            <div className="space-y-6 mb-8 max-h-[250px] overflow-y-auto custom-scrollbar pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start gap-4">
                  <div className="text-left">
                    <p className="text-xs font-bold text-white truncate w-32">{item["Product Name"]}</p>
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{item.quantity} Unit(s)</p>
                  </div>
                  <span className="font-black text-xs text-blue-400">₹{Math.round(item.Sales * (item.quantity || 1)).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-slate-800 my-8"></div>
            <div className="flex justify-between items-end mb-10">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Grand Total</p>
                <p className="text-4xl font-black text-white tracking-tighter">₹{Math.round(total).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-emerald-400 bg-emerald-400/5 p-4 rounded-2xl border border-emerald-400/20">
              <ShieldCheck size={20} />
              <span className="text-[9px] font-black uppercase tracking-widest leading-tight">Bank-Grade 256-Bit SSL Encryption</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}