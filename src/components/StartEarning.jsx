import React from 'react';
import { Award, Link2, Megaphone } from 'lucide-react';

const steps = [
  {
    num: 1,
    icon: Award,
    title: 'Choose a Brand',
    desc: 'Select from top-performing IT services and partner programs.',
  },
  {
    num: 2,
    icon: Link2,
    title: 'Generate Links',
    desc: 'Create your unique referral and tracking links in seconds.',
  },
  {
    num: 3,
    icon: Megaphone,
    title: 'Promote & Earn',
    desc: 'Share with your network and earn commissions on every conversion.',
  },
];

export default function StartEarning() {
  return (
    <section id="earning" className="earning-section">
      <div className="container">
        <div className="section-header">
          <span className="section-pill">Simple 3-Step Process</span>
          <h2 className="section-title">Start Earning with Softwave Technify</h2>
          <p className="section-subtitle">
            Join Softwave Technify and launch your affiliate journey in just three simple steps. No experience required!
          </p>
        </div>

        <div className="earning-steps">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="earning-card">
                <div className="step-badge">{step.num}</div>
                <div className="earning-icon">
                  <Icon size={24} />
                </div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="earning-cta">
          <button className="btn-join-now">Join Now</button>
          <p className="earning-note">Free to join • Start in 2 mins 🚀</p>
        </div>
      </div>
    </section>
  );
}
