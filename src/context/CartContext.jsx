import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('order_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('order_history', JSON.stringify(history));
  }, [history]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item["Product Name"] === product["Product Name"]);
      if (existing) {
        return prev.map(item => 
          item["Product Name"] === product["Product Name"] 
            ? { ...item, quantity: (item.quantity || 1) + 1 } 
            : item
        );
      }
      return [...prev, { ...product, cartId: Math.random(), quantity: 1 }];
    });
  };

  const updateQuantity = (cartId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = (item.quantity || 1) + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter(item => item.cartId !== cartId));
  };

  const confirmOrder = () => {
    if (cart.length === 0) return;
    const newOrder = {
      id: `ORD-₹{Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + (item.Sales * (item.quantity || 1)), 0)
    };
    setHistory(prev => [newOrder, ...prev]);
    setCart([]); 
  };

  const total = cart.reduce((sum, item) => sum + (item.Sales * (item.quantity || 1)), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, confirmOrder, history, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);