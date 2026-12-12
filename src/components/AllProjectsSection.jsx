import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  Zap,
  Globe,
  Code2,
  Smartphone,
  ShoppingCart,
  Layers,
  TrendingUp,
  Shield,
  Tag,
} from 'lucide-react';

const fallbackProjects = [
  {
    id: 1,
    title: 'Human Resource (HR) ERP',
    category: 'Project',
    status: 'Active',
    color: '#06b6d4',
    description: 'Comprehensive software solution designed to manage and automate HR operations.',
    features: ['Payroll Management', 'Leave Management', 'Attendance Management', 'Recruitment Management'],
    price: '₹40,000 - 500,000',
  },
  {
    id: 2,
    title: 'Finance & Accounting ERP',
    category: 'Project',
    status: 'Active',
    color: '#2563eb',
    description: 'Centralized software solution designed to manage and automate financial workflows.',
    features: ['General Ledger Management', 'Accounts Payable (AP)', 'Accounts Receivable (AR)', 'Billing & Invoicing System'],
    price: '₹30,000 - 300,000',
  },
  {
    id: 3,
    title: 'Website Redesign & Revamp',
    category: 'Project',
    status: 'Active',
    color: '#ef4444',
    description: 'Transform outdated, slow, or underperforming websites into modern, fast experiences.',
    features: ['Website Audit & Analysis', 'Modern UI/UX Redesign', 'Performance Optimization', 'SEO & Structure Enhancement'],
    price: '₹20,000 - 400,000',
  },
  {
    id: 4,
    title: 'Corporate & Business Websites',
    category: 'Project',
    status: 'Active',
    color: '#dc2626',
    description: 'Professional corporate websites tailored to build brand authority and capture leads.',
    features: ['Custom Corporate Design', 'Company Profile Section', 'Services & Solutions Pages', 'Lead Generation System'],
    price: '₹20,000 - 300,000',
  },
  {
    id: 5,
    title: 'Custom Website Development',
    category: 'Project',
    status: 'Active',
    color: '#eab308',
    description: 'Unique, scalable, and high-performing custom web applications built to your specs.',
    features: ['Custom UI/UX Design', 'Frontend Development', 'Backend Development'],
    price: '₹10,000 - 300,000',
  },
  {
    id: 6,
    title: 'App Maintenance & Support',
    category: 'Project',
    status: 'Active',
    color: '#14b8a6',
    description: 'Ensure your mobile application remains secure, up-to-date, and high-performing.',
    features: ['Technical Support & Bug Fixing', 'Performance Optimization', 'Security Management'],
    price: '₹30,000 - 300,000',
  },
  {
    id: 7,
    title: 'Grocery Delivery App Development',
    category: 'Project',
    status: 'Active',
    color: '#a855f7',
    description: 'End-to-end grocery delivery platform with customer, partner, and admin apps.',
    features: ['Customer App Features', 'Delivery Partner App Features', 'Admin Panel Features'],
    price: '₹60,000 - 300,000',
  },
  {
    id: 8,
    title: 'Food Delivery App Development',
    category: 'Project',
    status: 'Active',
    color: '#f59e0b',
    description: 'Complete food ordering and delivery ecosystem for restaurants and aggregators.',
    features: ['Customer App Features', 'Restaurant Panel Features', 'Delivery Partner App Features', 'Admin Panel Features'],
    price: '₹30,000 - 300,000',
  },
  {
    id: 9,
    title: 'API & Third-Party Integration',
    category: 'Project',
    status: 'Active',
    color: '#64748b',
    description: 'Seamless integration of payment gateways, CRMs, ERPs, SMS, and social APIs.',
    features: ['RESTful API Development', 'Payment Gateway Integration', 'CRM & ERP Integration', 'SMS & Email Integration'],
    price: '₹20,000 - 90,000',
  },
  {
    id: 10,
    title: 'Cross-Platform App Development',
    category: 'Project',
    status: 'Active',
    color: '#2563eb',
    description: 'Build apps for both Android and iOS using a single Flutter or React Native codebase.',
    features: ['Flutter / React Native', 'Single Codebase Development', 'Custom UI/UX Design', 'Backend & API Integration'],
    price: '₹30,000 - 250,000',
  },
  {
    id: 11,
    title: 'Search Engine Optimization (SEO)',
    category: 'Project',
    status: 'Active',
    color: '#f97316',
    description: 'Digital marketing strategy focused on improving your website visibility on Google.',
    features: ['Website Audit & Analysis', 'Keyword Research & Strategy', 'On-Page & Technical SEO', 'Local SEO'],
    price: '₹10,000 - 60,000',
  },
  {
    id: 12,
    title: 'Online Reputation Management (ORM)',
    category: 'Project',
    status: 'Active',
    color: '#475569',
    description: 'Monitoring, managing, and improving your brand image across digital platforms.',
    features: ['Online Brand Monitoring (Web & Social Media)'],
    price: '₹5,000 - 50,000',
  },
];

const iconCycle = [Zap, Globe, Code2, Smartphone, ShoppingCart, Layers, TrendingUp, Shield];

export default function AllProjectsSection() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    fetch('http://localhost:5000/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = projects.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <section id="all-services" className="projects-section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'left', marginBottom: 24 }}>
          <h2 className="section-title">All Projects &amp; Services</h2>
          <p className="section-subtitle" style={{ margin: 0 }}>
            Explore our complete range of services and solutions
          </p>
        </div>

        <div className="projects-search-bar">
          <Search size={18} color="#94a3b8" />
          <input
            type="text"
            placeholder="Search by name, category, or description..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="projects-grid">
          {visible.map((project, idx) => {
            const Icon = iconCycle[idx % iconCycle.length];
            return (
              <div key={project.id} className="project-card">
                <div>
                  <div className="project-card-top">
                    <div className="project-icon" style={{ background: project.color }}>
                      <Icon size={20} color="#ffffff" />
                    </div>
                    <div className="project-title-wrap">
                      <h4>{project.title}</h4>
                      <span className="project-sub">{project.category}</span>
                    </div>
                    <span className="project-active-badge">{project.status}</span>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <ul className="project-features">
                    {project.features.map((feat, i) => (
                      <li key={i}>
                        <CheckCircle2 size={14} color="#6366f1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="project-meta-box">
                    <div>
                      <span className="meta-label">Category</span>
                      <span className="meta-val">
                        <Tag size={12} color="#6366f1" /> {project.category}
                      </span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className="meta-label">Price</span>
                      <span className="meta-price">{project.price}</span>
                    </div>
                  </div>

                  <a href="#contact" className="btn-project-submit">
                    Submit
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="projects-pagination">
          <span className="pagination-info">
            Showing {(currentPage - 1) * perPage + 1}-{Math.min(currentPage * perPage, filtered.length)} of {filtered.length} projects
          </span>
          <div className="pagination-controls">
            <button disabled={currentPage === 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
              &lt; Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                className={currentPage === num ? 'active' : ''}
                onClick={() => setPage(num)}
              >
                {num}
              </button>
            ))}
            <button disabled={currentPage === totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
              Next &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
