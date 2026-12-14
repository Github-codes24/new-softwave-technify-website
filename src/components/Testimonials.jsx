import React, { useState, useEffect } from 'react';

const fallbackTestimonials = [
  {
    id: 1,
    name: 'Neha Gupta',
    role: 'Sales Partner',
    rating: 5,
    quote:
      'The platform makes it so easy to track and share solutions. The 24/7 support team is always available to help. I’ve been earning steadily with zero upfront investment!',
    avatar: 'NG',
    color: '#3b82f6',
  },
  {
    id: 2,
    name: 'Vikram Singh',
    role: 'Lead Generation Agent',
    rating: 5,
    quote:
      'I was unsure initially, but the process is super simple and transparent. Softwave Technify’s dashboard gives me real-time updates on my referrals and payouts.',
    avatar: 'VS',
    color: '#8b5cf6',
  },
  {
    id: 3,
    name: 'Sanjay Mehta',
    role: 'Regional IT Consultant',
    rating: 5,
    quote:
      'The solutions here are top-notch and in high demand. The payout speed is great, and my clients are very happy with the IT & BPO services delivered.',
    avatar: 'SM',
    color: '#ec4899',
  },
];

export default function Testimonials() {
  const [items, setItems] = useState(fallbackTestimonials);

  useEffect(() => {
    fetch('http://localhost:5000/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {
        // Keep fallback if backend is not running
      });
  }, []);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-pill">What Our Partners Say</span>
          <h2 className="section-title">
            Success Stories from <span className="gradient-text">Vendors &amp; Agents</span>
          </h2>
          <p className="section-subtitle">
            Real experiences from our growing community of vendors and agents.
          </p>
        </div>

        <div className="testimonials-grid">
          {items.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="avatar-circle" style={{ background: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                  <div className="stars">{'★'.repeat(t.rating)}</div>
                </div>
              </div>
              <p className="testimonial-quote">“{t.quote}”</p>
            </div>
          ))}
        </div>

        <div className="trust-bar">
          <div>Join hundreds of satisfied vendors and agents</div>
          <div className="trust-stats">
            <span>500+ Active Partners</span>
            <span>•</span>
            <span style={{ color: '#f59e0b' }}>★ 4.9/5 Average Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
