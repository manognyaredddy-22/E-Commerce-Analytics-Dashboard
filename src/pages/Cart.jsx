import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Plus, Minus, ChevronLeft } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();
  const navigate = useNavigate();

  const handleGoToCheckout = () => {
    // Navigate to the new Checkout page
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-center animate-in fade-in duration-700">
        <div className="bg-slate-100 p-8 rounded-full mb-6 text-slate-300">
          <ShoppingBag size={64} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-xs mx-auto font-medium">
          Looks like you haven't added any premium workspace gear yet.
        </p>
        <Link 
          to="/" 
          className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8 lg:p-12 text-left animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
          Shopping Cart <span className="text-blue-600 text-lg font-bold bg-blue-50 px-3 py-1 rounded-xl">{cart.length}</span>
        </h1>
        <Link to="/" className="text-slate-400 hover:text-blue-600 font-bold flex items-center gap-2 transition-colors">
          <ChevronLeft size={18} /> Continue Shopping
        </Link>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* List of Products */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <div key={item.cartId} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 group hover:border-blue-100 transition-all duration-300">
              <div className="flex items-center gap-6 w-full sm:w-auto">
                <div className="w-24 h-24 bg-slate-50 rounded-[1.8rem] flex-shrink-0 flex items-center justify-center text-blue-600 font-black border border-slate-100">
                   <ShoppingBag size={32} strokeWidth={1.5} />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-slate-800 line-clamp-1 text-lg mb-1">{item["Product Name"]}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 inline-block px-2 py-1 rounded-md">{item.Category}</p>
                  <p className="text-blue-600 font-black mt-2 text-lg">₹{Math.round(item.Sales).toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-8">
                {/* Quantity Controls */}
                <div className="flex items-center bg-slate-50 border border-slate-100 rounded-2xl p-1 shadow-inner">
                  <button 
                    onClick={() => updateQuantity(item.cartId, -1)}
                    className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-400 hover:text-blue-600 active:scale-90"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="px-5 font-black text-slate-800 min-w-[45px] text-center text-lg">
                    {item.quantity || 1}
                  </span>
                  <button 
                    onClick={() => updateQuantity(item.cartId, 1)}
                    className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-400 hover:text-blue-600 active:scale-90"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <div className="text-right min-w-[120px]">
                  <p className="text-[10px] font-black text-slate-300 uppercase tracking-tighter mb-1">Subtotal</p>
                  <span className="text-2xl font-black text-slate-900">
                    ₹{Math.round(item.Sales * (item.quantity || 1)).toLocaleString()}
                  </span>
                </div>

                <button 
                  onClick={() => removeFromCart(item.cartId)}
                  className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300"
                >
                  <Trash2 size={22} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl shadow-blue-100/20 sticky top-32 overflow-hidden relative">
            {/* Background Accent */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl"></div>
            
            <h2 className="text-2xl font-black mb-8 relative z-10 tracking-tight">Order Summary</h2>
            <div className="space-y-5 mb-10 relative z-10">
              <div className="flex justify-between text-slate-400 font-bold text-sm">
                <span>Total Items</span>
                <span className="text-white">{cart.reduce((a, b) => a + (b.quantity || 1), 0)}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-bold text-sm">
                <span>Shipping</span>
                <span className="text-emerald-400 font-black text-[10px] uppercase tracking-widest bg-emerald-400/10 px-2 py-1 rounded-md">Free</span>
              </div>
              <div className="flex justify-between text-slate-400 font-bold text-sm">
                <span>Estimated Tax</span>
                <span className="text-white">₹0.00</span>
              </div>
              <div className="h-px bg-slate-800 my-6"></div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Grand Total</p>
                  <span className="text-4xl font-black text-white tracking-tighter">
                    ₹{Math.round(total).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={handleGoToCheckout}
              className="w-full bg-blue-600 hover:bg-blue-500 py-6 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl shadow-blue-900/40 relative z-10 group"
            >
              Proceed to Checkout 
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="mt-6 text-[10px] text-slate-500 font-bold text-center uppercase tracking-widest opacity-60">
              Secure 256-bit SSL encrypted checkout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}