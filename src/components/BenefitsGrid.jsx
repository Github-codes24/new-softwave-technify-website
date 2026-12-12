import React from 'react';
import { DollarSign, Zap, RefreshCw, Target, Globe, Headphones, ChevronRight } from 'lucide-react';

const benefits = [
  {
    icon: DollarSign,
    bg: '#dcfce7',
    color: '#16a34a',
    title: 'No Sales & Marketing Cost',
    desc: 'Focus on delivery while our partner network brings you qualified leads and ongoing projects.',
  },
  {
    icon: Zap,
    bg: '#fef9c3',
    color: '#ca8a04',
    title: 'Zero Upfront Investment',
    desc: 'Get started immediately with zero registration or onboarding fees.',
  },
  {
    icon: RefreshCw,
    bg: '#dbeafe',
    color: '#2563eb',
    title: 'Regular Project Flow',
    desc: 'Receive a steady stream of verified IT, web, and BPO projects every month.',
  },
  {
    icon: Target,
    bg: '#fee2e2',
    color: '#dc2626',
    title: 'Performance-Driven Model',
    desc: 'Transparent milestones and performance-based payouts with real-time tracking.',
  },
  {
    icon: Globe,
    bg: '#e0e7ff',
    color: '#4f46e5',
    title: 'Market Expansion Opportunity',
    desc: 'Scale your reach across domestic and international markets effortlessly.',
  },
  {
    icon: Headphones,
    bg: '#f3e8ff',
    color: '#9333ea',
    title: 'Complete Business Support',
    desc: '24/7 dedicated account managers, technical guidance, and client follow-ups.',
  },
];

export default function BenefitsGrid() {
  return (
    <section className="benefits-section">
      <div className="container">
        <div className="benefits-grid">
          {benefits.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="benefit-card">
                <div className="benefit-icon" style={{ background: item.bg, color: item.color }}>
                  <Icon size={24} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <a href="#services" className="learn-more-link">
                  Learn More <ChevronRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
