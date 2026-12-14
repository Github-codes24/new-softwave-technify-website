import React, { useState } from 'react';
import { Send, CheckCircle2, PhoneCall, Mail, MapPin } from 'lucide-react';

export default function ContactProjectSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Mobile App Development',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: 'error', text: data.error || 'Something went wrong.' });
      } else {
        setStatus({ type: 'success', text: data.message });
        setForm({
          name: '',
          phone: '',
          email: '',
          service: 'Mobile App Development',
          message: '',
        });
      }
    } catch {
      setStatus({ type: 'error', text: 'Could not connect to server. Please make sure backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-card">
          <div className="contact-info">
            <span className="section-pill">Get In Touch</span>
            <h2>Start Your Project with SoftTech</h2>
            <p>
              Have an idea for a website, mobile app, ERP, or digital solution? Share your requirements and our team will get back to you within 24 hours.
            </p>
            <ul className="contact-bullets">
              <li><CheckCircle2 size={16} color="#2563eb" /> Free project consultation &amp; estimate</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> NDA-protected &amp; confidential</li>
              <li><CheckCircle2 size={16} color="#2563eb" /> Dedicated project manager</li>
            </ul>

            <div className="contact-quick-info">
              <div className="quick-info-item">
                <div className="quick-info-icon"><PhoneCall size={16} /></div>
                <div>
                  <span className="quick-info-label">Call / WhatsApp</span>
                  <span className="quick-info-val">+91-8381009662</span>
                </div>
              </div>
              <div className="quick-info-item">
                <div className="quick-info-icon"><Mail size={16} /></div>
                <div>
                  <span className="quick-info-label">Email Us</span>
                  <span className="quick-info-val">info@softwavetechnify.in</span>
                </div>
              </div>
              <div className="quick-info-item">
                <div className="quick-info-icon"><MapPin size={16} /></div>
                <div>
                  <span className="quick-info-label">Office</span>
                  <span className="quick-info-val">Nagpur, Maharashtra</span>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form-panel" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91-8381009662"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Service Needed</label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option>Mobile App Development</option>
                  <option>Website Development</option>
                  <option>HR / Finance ERP</option>
                  <option>E-Commerce / Delivery App</option>
                  <option>SEO &amp; Digital Marketing</option>
                  <option>Other Custom Solution</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Project Details</label>
              <textarea
                rows="4"
                placeholder="Tell us about your project, timeline, and goals..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            {status.text && (
              <div className={`form-status ${status.type}`}>
                {status.text}
              </div>
            )}

            <button type="submit" className="btn-submit-project" disabled={loading}>
              <Send size={16} />
              {loading ? 'Sending...' : 'Send Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
