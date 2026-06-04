import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Papa from 'papaparse';
import { useCart } from '../context/CartContext';
import { Star, ArrowLeft, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    Papa.parse("/superstore.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        setProduct(results.data[id]);
      }
    });
  }, [id]);

  if (!product) return <div className="p-20 text-center font-bold">Loading Details...</div>;

  const getHighResImage = () => {
    const nameParts = product["Product Name"].split(' ');
    const mainItem = nameParts[nameParts.length - 1];
    const searchQuery = `₹{product.Category} ₹{mainItem}`.replace(/\s+/g, ',');
    return `https://loremflickr.com/800/600/₹{searchQuery}?lock=₹{id}`;
  };

  return (
    <div className="max-w-7xl mx-auto p-8 lg:p-12 text-left">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 font-bold mb-8 hover:text-blue-600 transition-colors group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Storefront
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="bg-white p-4 rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden sticky top-24 h-fit">
          <img 
            src={getHighResImage()} 
            className="w-full h-[500px] object-cover rounded-[2.5rem]" 
            alt="product"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-blue-600 font-black uppercase text-xs tracking-widest mb-2">{product.Category}</span>
          <h1 className="text-5xl font-black text-slate-900 mb-6 leading-tight">{product["Product Name"]}</h1>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="flex text-orange-400">
               {[...Array(5)].map((_, i) => <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} />)}
            </div>
            <span className="text-slate-400 font-bold">4.2 (128 Reviews)</span>
          </div>

          <div className="text-4xl font-black text-slate-900 mb-8">₹{Math.round(product.Sales).toLocaleString()}</div>

          <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">
            This premium {product.Category.toLowerCase()} item is optimized for {product.Segment.toLowerCase()} performance. 
            Engineered with high durability for a modern workspace experience.
          </p>

          <div className="flex gap-4 mb-10">
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 flex-1 border border-slate-100">
              <Truck className="text-blue-600" size={24} /> <span className="text-xs font-bold text-slate-600">Free Shipping</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center gap-3 flex-1 border border-slate-100">
              <ShieldCheck className="text-emerald-600" size={24} /> <span className="text-xs font-bold text-slate-600">2-Year Warranty</span>
            </div>
          </div>

          <button 
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white py-6 rounded-[2rem] font-black text-xl hover:bg-blue-700 shadow-xl shadow-blue-100 flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            Add to Order <ShoppingBag size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}