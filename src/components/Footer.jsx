import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ color: '#ffffff', marginBottom: 12 }}>
              <div className="brand-icon">ST</div>
              <span>SoftTech</span>
            </div>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.6, color: '#94a3b8' }}>
              SoftTech connects businesses with top-tier IT, Web, App, and BPO/KPO solutions while empowering partners to earn recurring commissions.
            </p>
          </div>

          <div>
            <h5>Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#help">Help</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </div>

          <div>
            <h5>Services</h5>
            <ul className="footer-links">
              <li><a href="#services">Static Website</a></li>
              <li><a href="#services">Dynamic Website</a></li>
              <li><a href="#services">E-Commerce Development</a></li>
              <li><a href="#services">BPO/KPO Project</a></li>
            </ul>
          </div>

          <div>
            <h5>Popular Projects</h5>
            <ul className="footer-links">
              <li><a href="#services">Website Development</a></li>
              <li><a href="#services">Mobile App Development</a></li>
              <li><a href="#services">ERP Solutions</a></li>
              <li><a href="#services">SEO &amp; Lead Generation</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Designed and Developed by SoftTech Technologies Pvt Ltd</span>
          <span>Copyright © 2026 SoftTech. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
