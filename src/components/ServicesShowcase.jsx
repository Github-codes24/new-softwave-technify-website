import React, { useState, useEffect } from 'react';
import {
  Headphones,
  Globe,
  TrendingUp,
  ShoppingCart,
  Layers,
  Code,
  Smartphone,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';

const iconMap = {
  'bpo-kpo': Headphones,
  'static-website': Globe,
  'digital-marketing': TrendingUp,
  ecommerce: ShoppingCart,
  erp: Layers,
  'web-project': Code,
  'app-project': Smartphone,
};

const fallbackServices = [
  {
    id: 'bpo-kpo',
    name: 'BPO/KPO Project',
    badge: 'Available',
    title: 'BPO/KPO Project',
    description:
      'Business Process Outsourcing (BPO) & KPO involves outsourcing routine business operations to improve efficiency, reduce costs, and focus on core activities. Our BPO services include customer support services, Data Entry & Processing, Back Office Support, Technical Support, and Lead Generation.',
    highlights: [
      'Customer Support Services',
      'Data Entry & Processing',
      'Back Office Support',
      'Technical Support',
    ],
    diagramLabels: ['1. Process Analysis', '2. Process Execution', '3. Quality Control', '4. Client Delivery'],
  },
];

export default function ServicesShowcase() {
  const [services, setServices] = useState(fallbackServices);
  const [activeId, setActiveId] = useState('bpo-kpo');

  useEffect(() => {
    fetch('http://localhost:5000/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setServices(data);
          setActiveId(data[0].id);
        }
      })
      .catch(() => {
        // Keep fallback if backend is not running
      });
  }, []);

  const activeService = services.find((s) => s.id === activeId) || services[0];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <span className="section-pill">Our Services</span>
          <h2 className="section-title">Comprehensive IT Solutions</h2>
        </div>

        <div className="service-tabs-wrapper">
          {services.map((service) => {
            const Icon = iconMap[service.id] || Globe;
            return (
              <button
                key={service.id}
                className={`service-tab ${activeService.id === service.id ? 'active' : ''}`}
                onClick={() => setActiveId(service.id)}
              >
                <Icon size={20} />
                <span>{service.name}</span>
              </button>
            );
          })}
        </div>

        <div className="service-detail-card">
          <div>
            <span className="badge-available">{activeService.badge}</span>
            <h3>{activeService.title}</h3>
            <p className="service-desc">{activeService.description}</p>

            <div className="service-highlights">
              {activeService.highlights.map((item, idx) => (
                <div key={idx} className="highlight-item">
                  <CheckCircle2 size={16} color="#2563eb" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button className="btn-purple">
              View More Details <ChevronRight size={16} />
            </button>
          </div>

          <div className="service-diagram">
            <div className="diagram-center">{activeService.title.split(' ')[0]}</div>
            <div className="diagram-steps">
              {activeService.diagramLabels.map((label, idx) => (
                <div key={idx} className="diagram-step">
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
