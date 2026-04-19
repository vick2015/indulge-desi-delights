import { useState } from "react";
import Hero from "./components/Hero";
import Products from "./components/Products";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import "./index.css";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCartItems((prev) => prev.filter((i) => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setCartItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const totalCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="app">
      <Navbar totalCount={totalCount} onCartClick={() => setCartOpen(true)} />
      <Hero />
      <Products onAddToCart={addToCart} />
      <AboutUs />
      <Contact />
      {cartOpen && (
        <Cart
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
        />
      )}
    </div>
  );
}
