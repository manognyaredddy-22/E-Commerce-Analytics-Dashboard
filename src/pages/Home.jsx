import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Papa from 'papaparse';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Star, Search } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();

  useEffect(() => {
    Papa.parse("/superstore.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        setProducts(results.data.filter(p => p["Product Name"]));
      }
    });
  }, []);

  const getProductImage = (product, idx) => {
    const nameParts = product["Product Name"].split(' ');
    const mainItem = nameParts[nameParts.length - 1]; // Get the last word (e.g. "Chair")
    const searchQuery = `₹{product.Category} ₹{mainItem}`.replace(/\s+/g, ',');
    return `https://loremflickr.com/400/300/₹{searchQuery}?lock=₹{idx}`;
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p["Product Name"].toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.Category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).slice(0, 12);

  if (products.length === 0) return <div className="p-20 text-center font-bold">Loading Storefront...</div>;

  return (
    <div className="max-w-7xl mx-auto p-8">
      <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6 text-left">
        <div className="w-full">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Featured Shop</h1>
          <p className="text-slate-500 font-medium">Premium workspace solutions for modern teams.</p>
        </div>
        <div className="flex gap-4 w-full lg:w-auto">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="pl-6 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none w-full shadow-sm"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className="px-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none font-bold shadow-sm cursor-pointer"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {["All", "Technology", "Furniture", "Office Supplies"].map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
        {filteredProducts.map((product, idx) => {
          const originalIndex = products.indexOf(product);
          return (
            <div key={idx} className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
              <Link to={`/product/₹{originalIndex}`}>
                <div className="h-52 bg-slate-50 rounded-3xl mb-4 overflow-hidden relative">
                  <img 
                    src={getProductImage(product, originalIndex)} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    alt="product" 
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase text-blue-600">
                    {product.Category}
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 truncate mb-1">{product["Product Name"]}</h3>
                <div className="flex items-center gap-1 mb-4 text-orange-400">
                  <Star size={12} fill="currentColor" />
                  <span className="text-xs font-bold text-slate-400 ml-1">4.2 (84 reviews)</span>
                </div>
              </Link>
              <div className="flex justify-between items-center mt-2">
                <span className="text-2xl font-black text-slate-900">₹{Math.round(product.Sales)}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-2xl text-sm font-bold shadow-lg active:scale-95 transition-all"
                >
                  Add
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}