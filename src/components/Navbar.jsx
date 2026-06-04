import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, BarChart3, Store, Package2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  
  const user = {
    name: "Alex",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  };

  return (
    <nav className="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center sticky top-0 z-50 shadow-sm">
      <Link to="/" className="text-2xl font-black text-blue-600 tracking-tighter hover:opacity-80 transition-opacity">
        MODERN.SHOP
      </Link>
      
      <div className="flex gap-6 items-center font-bold text-slate-600">
        <Link to="/" className="hover:text-blue-600 flex items-center gap-2 transition-colors">
          <Store size={18}/> <span className="hidden sm:inline">Storefront</span>
        </Link>
        
        <Link to="/orders" className="hover:text-blue-600 flex items-center gap-2 transition-colors">
          <Package2 size={18}/> <span className="hidden sm:inline">Purchase History</span>
        </Link>

        <Link to="/dashboard" className="hover:text-blue-600 flex items-center gap-2 transition-colors">
          <BarChart3 size={18}/> <span className="hidden sm:inline">Analytics</span>
        </Link>

        <Link to="/cart" className="relative p-2.5 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all group">
          <ShoppingCart size={20} />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-black group-hover:scale-110 transition-transform">
              {cart.length}
            </span>
          )}
        </Link>

        <div className="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>

        <Link to="/profile" className="flex items-center gap-2 bg-slate-50 p-1 pr-3 rounded-xl border border-slate-100 hover:border-blue-200 transition-all group">
          <img src={user.avatar} className="w-8 h-8 rounded-lg bg-white shadow-sm" alt="profile" />
          <div className="hidden lg:block text-left">
            <p className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1">Account</p>
            <p className="text-xs text-slate-800 leading-none group-hover:text-blue-600 transition-colors">{user.name}</p>
          </div>
        </Link>
      </div>
    </nav>
  );
}