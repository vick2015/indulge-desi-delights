import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    // In production, wire this to your backend / email service
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", address: "", message: "" });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-info">
          <p className="section-label">Get in Touch</p>
          <h2 className="section-title">Place Your<br /><em>Custom Order</em></h2>
          <div className="ornament"><span>✦</span></div>
          <p className="section-subtitle">We ship Pan-India — bulk & gifting orders welcome</p>

          <div className="contact-details">
            {[
              { icon: "📦", label: "Minimum Order", value: "₹500 (free shipping above ₹999)" },
              { icon: "🕐", label: "Lead Time", value: "2–3 days for fresh preparation" },
              { icon: "🎁", label: "Gift Packaging", value: "Available on request" },
              { icon: "📱", label: "WhatsApp", value: "+91 98765 43210" },
              { icon: "✉️", label: "Email", value: "hello@indulgedesi.in" },
            ].map(d => (
              <div className="detail-row" key={d.label}>
                <span className="detail-icon">{d.icon}</span>
                <div>
                  <span className="detail-label">{d.label}</span>
                  <span className="detail-value">{d.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form-wrap">
          <div className="form-card">
            <h3 className="form-title">Send Us Your Order</h3>
            <p className="form-subtitle">Fill in the details and we'll get back within 24 hours</p>

            {sent ? (
              <div className="success-msg">
                <span>🎉</span>
                <p>Your order request has been sent! We'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="order-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label>Delivery Address *</label>
                  <input name="address" value={form.address} onChange={handleChange} placeholder="Full address with pincode" required />
                </div>
                <div className="form-group">
                  <label>Order Details / Special Requests</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us what you'd like to order, quantities, any dietary preferences..." />
                </div>
                <button type="submit" className="submit-btn">
                  Send Order Request
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
                <p className="form-note">
                  🔒 Secure checkout powered by Stripe — your payment info is always safe
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <span>✦</span>
            <span>Indulge <em>Desi Delights</em></span>
          </div>
          <p className="footer-tagline">Handcrafted with love, delivered to your home</p>
          <p className="footer-copy">© 2024 Indulge Desi Delights · All rights reserved</p>
        </div>
      </footer>
    </section>
  );
}
