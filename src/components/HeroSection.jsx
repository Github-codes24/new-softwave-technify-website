import React, { useState, useEffect } from 'react';
import { Star, PhoneCall, ArrowRight, ChevronLeft, ChevronRight, Sparkles, ShieldCheck } from 'lucide-react';

const sliderImages = [
  {
    src: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85',
    alt: 'Mobile App Development',
    badge: 'Mobile Apps',
    caption: 'Android, iOS, React Native & Flutter Apps',
  },
  {
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    alt: 'Web & Dashboard Development',
    badge: 'Web & SaaS',
    caption: 'Custom Web Apps, Admin Panels & Dashboards',
  },
  {
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Backend & AI Solutions',
    badge: 'AI & Backend',
    caption: 'Scalable APIs, Cloud & AI Automation',
  },
];

const expertiseTags = [
  { label: 'App Development', dot: '#2563eb' },
  { label: 'Web Development', dot: '#f97316' },
  { label: 'UI/UX Design', dot: '#ec4899' },
  { label: 'E-Commerce', dot: '#10b981' },
  { label: 'ERP Solutions', dot: '#6366f1' },
  { label: 'Digital Marketing', dot: '#f59e0b' },
  { label: 'Cloud & DevOps', dot: '#0ea5e9' },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % sliderImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero-section hero-mesh-bg">
      <div className="container">
        <div className="hero-split">
          {/* Left Content */}
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={14} color="#f97316" />
              <span>Greater Nagpur&apos;s App &amp; Web Partner — Idea to Launch</span>
            </div>

            <h1 className="hero-headline">
              App Development Company in{' '}
              <span className="hero-headline-accent">Nagpur</span>
            </h1>

            <p className="hero-subtext">
              SoftTech builds Android apps, iOS apps, React Native apps, Flutter apps, web apps, AI solutions, admin panels and backend systems for startups and growing businesses in Nagpur.
            </p>

            <div className="hero-cta-row">
              <a href="#contact" className="hero-btn-primary">
                <PhoneCall size={17} /> Book Free Consultation
              </a>
              <a href="#all-services" className="hero-btn-secondary">
                Explore Services <ArrowRight size={16} />
              </a>
            </div>

            <div className="hero-trust-row">
              <div className="hero-rating-pill">
                <Star size={14} fill="#f59e0b" color="#f59e0b" />
                <span>4.8</span>
                <span style={{ fontWeight: 500, opacity: 0.75 }}>(38 Reviews)</span>
              </div>
              <span className="hero-trust-divider">•</span>
              <span className="hero-trust-text">
                <ShieldCheck size={15} color="#16a34a" /> Nagpur Office • Trusted by 150+ Clients
              </span>
            </div>
          </div>

          {/* Right Layered Slider */}
          <div className="hero-slider-wrap">
            <div className="hero-slider-glow" />
            <div className="hero-slider-frame">
              <img
                src={sliderImages[activeSlide].src}
                alt={sliderImages[activeSlide].alt}
                className="hero-slider-img"
              />

              <div className="hero-slider-top-badge">
                {sliderImages[activeSlide].badge}
              </div>

              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => setActiveSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)}
                className="slider-arrow slider-arrow-left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setActiveSlide((prev) => (prev + 1) % sliderImages.length)}
                className="slider-arrow slider-arrow-right"
              >
                <ChevronRight size={18} />
              </button>

              <div className="hero-slider-caption">
                <span>{sliderImages[activeSlide].caption}</span>
              </div>
            </div>

            <div className="hero-slider-dots">
              {sliderImages.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`hero-slider-dot ${activeSlide === idx ? 'active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Expertise Strip */}
        <div className="expertise-strip">
          <span className="expertise-label">Our Expertise:</span>
          {expertiseTags.map((tag) => (
            <span key={tag.label} className="expertise-chip">
              <span className="expertise-dot" style={{ background: tag.dot }} />
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
