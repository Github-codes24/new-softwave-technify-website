import React, { useState } from 'react';
import {
  Home,
  Briefcase,
  Phone,
  Cpu,
  ChevronDown,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Menu,
  X,
} from 'lucide-react';

const megaMenuColumns = [
  {
    title: 'App Development',
    links: ['Android App Development', 'iOS App Development', 'Cross-Platform Apps'],
  },
  {
    title: 'Web Development',
    links: ['Custom Website Development', 'Corporate Websites', 'Website Redesign & Revamp'],
  },
  {
    title: 'ERP & Backend',
    links: ['Human Resource (HR) ERP', 'Finance & Accounting ERP', 'API & Third-Party Integration'],
  },
  {
    title: 'Delivery & Apps',
    links: ['Food Delivery App', 'Grocery Delivery App', 'App Maintenance & Support'],
  },
  {
    title: 'Growth & Marketing',
    links: ['Search Engine Optimization (SEO)', 'Online Reputation (ORM)', 'Lead Generation'],
  },
];

const techMegaItems = [
  {
    title: 'React Native Development',
    desc: 'Cross-platform mobile apps for Android and iOS.',
  },
  {
    title: 'Node.js Development',
    desc: 'Backend APIs, dashboards, integrations and scalable systems.',
  },
  {
    title: 'Next.js Development',
    desc: 'Fast websites, landing pages and SEO-ready web apps.',
  },
  {
    title: 'Firebase Development',
    desc: 'Authentication, database, notifications and fast MVP backend.',
  },
  {
    title: 'Python / Django',
    desc: 'High-performance backend services and AI APIs.',
  },
  {
    title: 'AI App Development',
    desc: 'AI-powered business apps, automation and smart workflows.',
  },
];

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      {/* Top Info Bar */}
      <div className="top-utility-bar">
        <div className="container top-utility-inner">
          <span>Have a project in mind?</span>
          <div className="top-utility-links">
            <a href="tel:+918381009662" className="utility-pill">
              <Phone size={12} /> +91-8381009662
            </a>
            <a href="#contact" className="utility-pill">
              <MessageCircle size={12} /> WhatsApp
            </a>
            <a href="mailto:info@softwavetechnify.in" className="utility-pill">
              <Mail size={12} /> info@softwavetechnify.in
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="navbar">
        <div className="container navbar-inner">
          <a href="#home" className="brand">
            <img
              src="/images/logo.png"
              alt="Softwave Technify"
              style={{ height: 52, width: 'auto', objectFit: 'contain', display: 'block' }}
            />
          </a>

          <nav className="nav-links">
            <a href="#home" className="nav-link active">
              <Home size={15} />
              Home
            </a>

            <div
              className="nav-dropdown-wrap"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={`nav-link ${servicesOpen ? 'open' : ''}`}
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <Briefcase size={15} />
                Services
                <ChevronDown size={14} />
              </button>

              {servicesOpen && (
                <div className="mega-menu">
                  <div className="mega-menu-left">
                    <span className="mega-eyebrow">SERVICES</span>
                    <h4>App, website and software development for your business</h4>
                    <p>Browse each service to see what&apos;s included and how we work.</p>
                    <div className="mega-cta-group">
                      <a
                        href="#all-services"
                        className="mega-btn-primary"
                        onClick={() => setServicesOpen(false)}
                      >
                        View all services <ArrowUpRight size={14} />
                      </a>
                      <a
                        href="#contact"
                        className="mega-btn-secondary"
                        onClick={() => setServicesOpen(false)}
                      >
                        Contact Us <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>

                  <div className="mega-menu-grid">
                    {megaMenuColumns.map((col) => (
                      <div key={col.title} className="mega-col">
                        <h5>{col.title}</h5>
                        <ul>
                          {col.links.map((link) => (
                            <li key={link}>
                              <a href="#all-services" onClick={() => setServicesOpen(false)}>
                                {link}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mega-promo-card">
                    <img
                      src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=80"
                      alt="Plan your next product"
                    />
                    <div className="mega-promo-overlay">
                      <h5>Plan your next product</h5>
                      <p>Get a clear scope, timeline and launch path.</p>
                      <a
                        href="#contact"
                        className="mega-promo-btn"
                        onClick={() => setServicesOpen(false)}
                      >
                        Book consultation <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className="nav-dropdown-wrap"
              onMouseEnter={() => {
                setTechOpen(true);
                setServicesOpen(false);
              }}
              onMouseLeave={() => setTechOpen(false)}
            >
              <button
                type="button"
                className={`nav-link ${techOpen ? 'open' : ''}`}
                onClick={() => setTechOpen((prev) => !prev)}
              >
                <Cpu size={15} />
                Technologies
                <ChevronDown size={14} />
              </button>

              {techOpen && (
                <div className="mega-menu">
                  <div className="mega-menu-left">
                    <span className="mega-eyebrow">TECHNOLOGIES</span>
                    <h4>Modern tech stack for apps, websites and backend systems</h4>
                    <p>Choose the right technology stack for mobile apps, web apps, APIs, and AI products.</p>
                    <div className="mega-cta-group">
                      <a
                        href="#tech-stack"
                        className="mega-btn-primary"
                        onClick={() => setTechOpen(false)}
                      >
                        View technologies <ArrowUpRight size={14} />
                      </a>
                      <a
                        href="#contact"
                        className="mega-btn-secondary"
                        onClick={() => setTechOpen(false)}
                      >
                        Contact Us <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>

                  <div className="mega-menu-grid">
                    {techMegaItems.map((item) => (
                      <a
                        key={item.title}
                        href="#tech-stack"
                        className="mega-col"
                        onClick={() => setTechOpen(false)}
                        style={{ display: 'block' }}
                      >
                        <h5>{item.title}</h5>
                        <p style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.45 }}>
                          {item.desc}
                        </p>
                      </a>
                    ))}
                  </div>

                  <div className="mega-promo-card">
                    <img
                      src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
                      alt="Choose the right stack"
                    />
                    <div className="mega-promo-overlay">
                      <h5>Choose the right stack</h5>
                      <p>Apps, APIs, dashboards and scalable systems.</p>
                      <a
                        href="#contact"
                        className="mega-promo-btn"
                        onClick={() => setTechOpen(false)}
                      >
                        Talk to an expert <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <a href="#contact" className="nav-link">
              <Phone size={15} />
              Contact
            </a>
          </nav>

          <div className="nav-actions">
            <a href="#contact" className="btn-gradient-blue desktop-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Contact Us <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#all-services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#tech-stack" onClick={() => setMobileMenuOpen(false)}>Technologies</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            <a href="#contact" className="btn-gradient-blue" style={{ textAlign: 'center' }} onClick={() => setMobileMenuOpen(false)}>
              Contact Us
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
