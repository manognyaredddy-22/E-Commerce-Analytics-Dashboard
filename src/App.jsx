import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Component & Context Imports
import Navbar from './components/Navbar';
import { CartProvider } from './context/CartContext';

// Page Imports
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';
import ProductDetail from './pages/ProductDetail';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
          <Navbar />
          
          <main className="transition-all duration-500">
            <Routes>
              {/* Storefront - Home Page */}
              <Route path="/" element={<Home />} />
              
              {/* Product Details - Dynamic ID Route */}
              <Route path="/product/:id" element={<ProductDetail />} />
              
              {/* User Shopping Cart */}
              <Route path="/cart" element={<Cart />} />
              
              {/* Secure Checkout Flow */}
              <Route path="/checkout" element={<Checkout />} />
              
              {/* Purchase History */}
              <Route path="/orders" element={<Orders />} />
              
              {/* User Profile & Account Settings */}
              <Route path="/profile" element={<Profile />} />
              
              {/* Admin Analytics Dashboard */}
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>

          {/* Optional: Add a global footer here if needed later */}
        </div>
      </Router>
    </CartProvider>
  );
}