import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="about-visual">
          <div className="about-frame">
            <div className="frame-corner tl"/>
            <div className="frame-corner tr"/>
            <div className="frame-corner bl"/>
            <div className="frame-corner br"/>
            <div className="about-image-placeholder">
              <span className="about-big-emoji">👩‍🍳</span>
              <div className="about-glow"/>
            </div>
          </div>
          <div className="about-badge-float">
            <span className="badge-year">Est. 2024</span>
            <span className="badge-label">Made with ❤️</span>
          </div>
        </div>

        <div className="about-content">
          <p className="section-label">Our Story</p>
          <h2 className="section-title">
            Recipes Passed Down,<br />
            <em>Flavours Timeless</em>
          </h2>
          <div className="ornament"><span>✦</span></div>

          <p className="about-text">
            Indulge Desi Delights was born from a kitchen filled with the aroma of
            cardamom, saffron, and ghee — and a mother's desire to share what she
            has perfected over decades.
          </p>
          <p className="about-text">
            Every sweet and snack we make follows family recipes that have been
            treasured for generations. No preservatives, no shortcuts — just
            carefully sourced ingredients, patient hands, and an unwavering
            commitment to taste.
          </p>

          <div className="about-values">
            {[
              { icon: "🌿", title: "100% Natural", desc: "No artificial colours or preservatives" },
              { icon: "🏠", title: "Homemade", desc: "Crafted fresh in small batches" },
              { icon: "🚚", title: "Pan-India Shipping", desc: "Delivered fresh to your doorstep" },
            ].map(v => (
              <div className="value-item" key={v.title}>
                <span className="value-icon">{v.icon}</span>
                <div>
                  <strong>{v.title}</strong>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
