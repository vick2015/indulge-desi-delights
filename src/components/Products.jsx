import { useState } from "react";
import mathriImg from "../assets/mathri.jpg";
import "./Products.css";

const categories = ["All", "Sweets", "Snacks"];

const products = [
  {
    id: 1,
    name: "Crispy Mathri",
    category: "Snacks",
    price: 200,
    unit: "250g",
    image: mathriImg,
    desc: "Fried in fresh oil and perfect for tea time",
    tag: "Available",
    comingSoon: false,
  },
  {
    id: 2,
    name: "Kaju Katli",
    category: "Sweets",
    price: 599,
    unit: "500g",
    emoji: "🍬",
    desc: "Premium cashew fudge with silver leaf, melt-in-mouth texture",
    tag: "Coming Soon",
    comingSoon: true,
  },
  {
    id: 3,
    name: "Besan Ladoo",
    category: "Sweets",
    price: 299,
    unit: "500g",
    emoji: "🟡",
    desc: "Roasted chickpea flour rounds with ghee and cardamom",
    tag: "Coming Soon",
    comingSoon: true,
  },
  {
    id: 4,
    name: "Chakli",
    category: "Snacks",
    price: 249,
    unit: "400g",
    emoji: "🌀",
    desc: "Crispy rice flour spirals with cumin and sesame seeds",
    tag: "Coming Soon",
    comingSoon: true,
  },
  {
    id: 5,
    name: "Motichoor Ladoo",
    category: "Sweets",
    price: 349,
    unit: "500g",
    emoji: "🧡",
    desc: "Fine boondi rounds, delicately spiced with saffron & cardamom",
    tag: "Coming Soon",
    comingSoon: true,
  },
];

export default function Products({ onAddToCart }) {
  const [active, setActive] = useState("All");
  const [added, setAdded] = useState({});

  const filtered = active === "All" ? products : products.filter(p => p.category === active);

  const handleAdd = (product) => {
    onAddToCart(product);
    setAdded(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAdded(prev => ({ ...prev, [product.id]: false })), 1200);
  };

  return (
    <section className="products" id="menu">
      <div className="products-inner">
        <div className="products-header">
          <p className="section-label">Our Menu</p>
          <h2 className="section-title">Handcrafted Treats</h2>
          <div className="ornament"><span>✦</span></div>
          <p className="section-subtitle">Each bite carries generations of flavour and love</p>
        </div>

        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-tab ${active === cat ? "active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filtered.map(product => (
            <div key={product.id} className={`product-card ${product.comingSoon ? "coming-soon-card" : ""}`}>
              {product.tag && (
                <span className={`product-tag ${product.comingSoon ? "tag-soon" : "tag-available"}`}>
                  {product.tag}
                </span>
              )}
              <div className="product-emoji-wrap">
                {product.image ? (
                  <img src={product.image} alt={product.name} className="product-img" />
                ) : (
                  <span className="product-emoji">{product.emoji}</span>
                )}
                {product.comingSoon && (
                  <div className="coming-soon-overlay">
                    <span>Coming Soon</span>
                  </div>
                )}
              </div>
              <div className="product-info">
                <div className="product-header">
                  <h3 className="product-name">{product.name}</h3>
                  <span className="product-unit">{product.unit}</span>
                </div>
                <p className="product-desc">{product.desc}</p>
                <div className="product-footer">
                  <span className="product-price">₹{product.price}</span>
                  {product.comingSoon ? (
                    <span className="notify-btn">🔔 Notify Me</span>
                  ) : (
                    <button
                      className={`add-btn ${added[product.id] ? "added" : ""}`}
                      onClick={() => handleAdd(product)}
                    >
                      {added[product.id] ? (
                        <>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          Added
                        </>
                      ) : (
                        <>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                          </svg>
                          Add to Cart
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
