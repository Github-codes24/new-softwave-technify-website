import React, { useState } from 'react';
import { Code2, Server, Smartphone, Database, Cloud } from 'lucide-react';

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '4.9/5', label: 'Client Rating' },
  { value: '98%', label: 'On-Time Delivery' },
  { value: '7+ Years', label: 'Industry Experience' },
];

const techCategories = {
  Frontend: {
    icon: Code2,
    items: [
      { name: 'React.js', role: 'UI Library', abbr: 'Re', color: '#0284c7', bg: '#e0f2fe' },
      { name: 'Next.js', role: 'SSR & Full-Stack', abbr: 'Nx', color: '#0f172a', bg: '#f1f5f9' },
      { name: 'TypeScript', role: 'Type-Safe JS', abbr: 'TS', color: '#2563eb', bg: '#dbeafe' },
      { name: 'Tailwind CSS', role: 'Utility Styling', abbr: 'TW', color: '#0891b2', bg: '#cffafe' },
      { name: 'Vite', role: 'Fast Build Tool', abbr: 'Vt', color: '#7c3aed', bg: '#ede9fe' },
      { name: 'Redux Toolkit', role: 'State Management', abbr: 'Rx', color: '#9333ea', bg: '#f3e8ff' },
    ],
  },
  Backend: {
    icon: Server,
    items: [
      { name: 'Node.js', role: 'Runtime', abbr: 'Nj', color: '#16a34a', bg: '#dcfce7' },
      { name: 'Express.js', role: 'REST Framework', abbr: 'Ex', color: '#334155', bg: '#e2e8f0' },
      { name: 'Python / Django', role: 'API & AI Backend', abbr: 'Py', color: '#ca8a04', bg: '#fef9c3' },
      { name: 'REST APIs', role: 'Service Layer', abbr: 'API', color: '#2563eb', bg: '#dbeafe' },
      { name: 'GraphQL', role: 'Flexible Queries', abbr: 'GQ', color: '#db2777', bg: '#fce7f3' },
      { name: 'Microservices', role: 'Scalable Arch', abbr: 'MS', color: '#ea580c', bg: '#ffedd5' },
    ],
  },
  Mobile: {
    icon: Smartphone,
    items: [
      { name: 'React Native', role: 'Cross-Platform', abbr: 'RN', color: '#0284c7', bg: '#e0f2fe' },
      { name: 'Flutter', role: 'Native Performance', abbr: 'Fl', color: '#2563eb', bg: '#dbeafe' },
      { name: 'Android (Kotlin)', role: 'Native Android', abbr: 'Kt', color: '#7c3aed', bg: '#ede9fe' },
      { name: 'iOS (Swift)', role: 'Native iOS', abbr: 'Sw', color: '#ea580c', bg: '#ffedd5' },
      { name: 'Expo', role: 'Rapid Delivery', abbr: 'Xp', color: '#0f172a', bg: '#f1f5f9' },
    ],
  },
  Database: {
    icon: Database,
    items: [
      { name: 'PostgreSQL', role: 'Relational DB', abbr: 'PG', color: '#1d4ed8', bg: '#dbeafe' },
      { name: 'MongoDB', role: 'NoSQL Document', abbr: 'Mg', color: '#15803d', bg: '#dcfce7' },
      { name: 'MySQL', role: 'Structured Data', abbr: 'My', color: '#0369a1', bg: '#e0f2fe' },
      { name: 'Redis', role: 'In-Memory Cache', abbr: 'Rd', color: '#dc2626', bg: '#fee2e2' },
      { name: 'Firebase', role: 'Realtime Sync', abbr: 'Fb', color: '#d97706', bg: '#fef3c7' },
    ],
  },
  Cloud: {
    icon: Cloud,
    items: [
      { name: 'AWS', role: 'Cloud Infra', abbr: 'AW', color: '#ea580c', bg: '#ffedd5' },
      { name: 'Google Cloud', role: 'AI & Compute', abbr: 'GC', color: '#2563eb', bg: '#dbeafe' },
      { name: 'Docker', role: 'Containers', abbr: 'Dk', color: '#0284c7', bg: '#e0f2fe' },
      { name: 'Vercel', role: 'Edge Hosting', abbr: 'Vc', color: '#0f172a', bg: '#f1f5f9' },
      { name: 'Cloudflare', role: 'CDN & Security', abbr: 'CF', color: '#f97316', bg: '#ffedd5' },
    ],
  },
};

export default function StatsAndTechSection() {
  const [activeTech, setActiveTech] = useState('Frontend');
  const current = techCategories[activeTech];

  return (
    <>
      {/* Stats Bar */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, idx) => (
              <div key={idx} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech-stack" className="tech-section">
        <div className="container">
          <div className="section-header">
            <span className="section-pill">Technologies</span>
            <h2 className="section-title">Our Tech Stack</h2>
            <p className="section-subtitle">
              We use modern, battle-tested technologies to build fast, secure, and scalable products.
            </p>
          </div>

          <div className="tech-pill-tabs">
            {Object.entries(techCategories).map(([cat, data]) => {
              const Icon = data.icon;
              const isActive = activeTech === cat;
              return (
                <button
                  key={cat}
                  className={`tech-pill-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTech(cat)}
                >
                  <Icon size={16} />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="tech-showcase-grid">
            {current.items.map((tech) => (
              <div key={tech.name} className="tech-brand-card">
                <div
                  className="tech-brand-badge"
                  style={{ background: tech.bg, color: tech.color }}
                >
                  {tech.abbr}
                </div>
                <div>
                  <div className="tech-brand-name">{tech.name}</div>
                  <div className="tech-brand-role">{tech.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
