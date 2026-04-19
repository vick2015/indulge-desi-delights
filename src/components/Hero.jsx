import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-pattern"/>
        <div className="hero-glow"/>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span>✦</span> Handcrafted with Love <span>✦</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-top">Indulge in</span>
          <span className="hero-title-main">Desi Delights</span>
          <span className="hero-title-sub">Pure. Homemade. Irresistible.</span>
        </h1>

        <p className="hero-desc">
          Authentic Indian sweets & snacks crafted from age-old recipes,
          made fresh with the finest ingredients — just like home used to taste.
        </p>

        <div className="hero-ctas">
          <a href="#menu" className="btn-primary">
            Explore Our Menu
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a href="#contact" className="btn-secondary">Place an Order</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">50+</span>
            <span className="stat-label">Varieties</span>
          </div>
          <div className="stat-divider"/>
          <div className="stat">
            <span className="stat-num">100%</span>
            <span className="stat-label">Homemade</span>
          </div>
          <div className="stat-divider"/>
          <div className="stat">
            <span className="stat-num">Fresh</span>
            <span className="stat-label">Daily Made</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-plate">
          <div className="plate-ring outer"/>
          <div className="plate-ring middle"/>
          <div className="plate-ring inner"/>
          <div className="plate-center">
            <span className="plate-emoji">🪔</span>
          </div>
          <div className="floating-item item-1">🍮</div>
          <div className="floating-item item-2">🧁</div>
          <div className="floating-item item-3">🍯</div>
          <div className="floating-item item-4">🫘</div>
          <div className="floating-item item-5">🌸</div>
          <div className="floating-item item-6">✨</div>
        </div>
      </div>

      <a href="#menu" className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line"/>
      </a>
    </section>
  );
}
