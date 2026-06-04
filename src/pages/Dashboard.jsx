import React, { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';
import { useCart } from '../context/CartContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, ShoppingCart, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, bg }) => (
  <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center justify-between">
    <div>
      <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-900">{value}</h3>
    </div>
    <div className={`₹{bg} p-4 rounded-2xl text-white shadow-lg`}>
      <Icon size={24} />
    </div>
  </div>
);

const Dashboard = () => {
  const [csvData, setCsvData] = useState([]);
  const { history } = useCart();

  useEffect(() => {
    Papa.parse("/superstore.csv", {
      download: true,
      header: true,
      dynamicTyping: true,
      complete: (results) => {
        setCsvData(results.data.filter(row => row.Sales));
      }
    });
  }, []);

  const combinedData = useMemo(() => {
    const liveItems = history.flatMap(order => order.items);
    return [...csvData, ...liveItems];
  }, [csvData, history]);

  const stats = useMemo(() => {
    return combinedData.reduce((acc, curr) => ({
      sales: acc.sales + (curr.Sales || 0),
      profit: acc.profit + (curr.Profit || (curr.Sales * 0.15) || 0),
      orders: acc.orders + 1
    }), { sales: 0, profit: 0, orders: 0 });
  }, [combinedData]);

  const categoryData = useMemo(() => {
    const grouped = combinedData.reduce((acc, curr) => {
      if (!acc[curr.Category]) acc[curr.Category] = { name: curr.Category, sales: 0 };
      acc[curr.Category].sales = Math.round(acc[curr.Category].sales + (curr.Sales || 0));
      return acc;
    }, {});
    return Object.values(grouped);
  }, [combinedData]);

  return (
    <div className="max-w-7xl mx-auto py-10 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard title="Total Revenue" value={`₹₹{Math.round(stats.sales).toLocaleString()}`} icon={DollarSign} bg="bg-blue-600" />
        <StatCard title="Total Orders" value={stats.orders.toLocaleString()} icon={ShoppingCart} bg="bg-indigo-600" />
        <StatCard title="Total Profit" value={`₹₹{Math.round(stats.profit).toLocaleString()}`} icon={TrendingUp} bg="bg-emerald-600" />
      </div>

      <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
        <h2 className="text-xl font-black text-slate-900 mb-8 px-2">Revenue by Category (Live Data)</h2>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: '#f8fafc'}} />
              <Bar dataKey="sales" fill="#3b82f6" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;