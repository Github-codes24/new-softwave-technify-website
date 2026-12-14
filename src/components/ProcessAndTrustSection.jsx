import React from 'react';
import { Search, PenTool, Code2, Rocket, ShieldCheck, Clock, Award, Users, ArrowRight } from 'lucide-react';

const processSteps = [
  {
    num: '01',
    icon: Search,
    title: 'Discovery & Planning',
    desc: 'We understand your business goals, target audience, and project scope.',
    bg: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
  },
  {
    num: '02',
    icon: PenTool,
    title: 'UI/UX Design',
    desc: 'Clean, modern wireframes and interactive prototypes tailored to your brand.',
    bg: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Development & QA',
    desc: 'Agile development with rigorous testing for speed, security, and reliability.',
    bg: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
  },
  {
    num: '04',
    icon: Rocket,
    title: 'Launch & Support',
    desc: 'Smooth deployment with ongoing maintenance and 24/7 technical support.',
    bg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
  },
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: '100% Transparent Pricing',
    desc: 'Clear milestones with zero hidden charges.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    desc: 'Strict sprint schedules so you launch on time.',
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    desc: 'Thoroughly tested codebases built for scale.',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    desc: 'Direct communication with developers & managers.',
  },
];

export default function ProcessAndTrustSection() {
  return (
    <>
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            {/* <span className="section-pill">How We Work</span> */}
            <h2 className="section-title">Our Process</h2>
            <p className="section-subtitle">
              A proven 4-step workflow that turns your idea into a high-performing digital product.
            </p>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="showcase-card" style={{ height: 270 }}>
                  <img src={step.bg} alt={step.title} className="showcase-card-img" />
                  <div className="showcase-card-gradient" />

                  <div className="showcase-default">
                    <span
                      style={{
                        display: 'inline-block',
                        background: '#f97316',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 999,
                        marginBottom: 8,
                      }}
                    >
                      Step {step.num}
                    </span>
                    <h4>{step.title}</h4>
                    <span className="showcase-view-link">
                      Hover for details <ArrowRight size={14} />
                    </span>
                  </div>

                  <div className="showcase-hover">
                    <div className="showcase-hover-icon">
                      <Icon size={18} color="#ffffff" />
                    </div>
                    <h4>
                      {step.num}. {step.title}
                    </h4>
                    <p style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.55, marginBottom: 14 }}>
                      {step.desc}
                    </p>
                    <a href="#contact" className="showcase-hover-btn">
                      Start Project <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="trust-section">
        <div className="container">
          <div className="section-header">
            {/* <span className="section-pill">Why Softwave Technify</span> */}
            <h2 className="section-title">Why Clients Trust Us</h2>
          </div>

          <div className="trust-grid">
            {trustItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="trust-card">
                  <div className="trust-icon">
                    <Icon size={22} />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
