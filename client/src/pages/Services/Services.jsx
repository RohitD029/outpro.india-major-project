import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaLaptopCode, FaMobileAlt, FaPaintBrush, FaCloud, FaCode, FaCubes, FaCheck } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';
import './Services.css';

function useInView(t = 0.1) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: t });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [t]);
  return { ref, inView: v };
}

const services = [
  { id: 'web-development', icon: <FaLaptopCode size={36} />, title: 'Web Development', subtitle: 'High-Performance Platforms', desc: 'Blazing-fast, SEO-optimized websites using React.js and modern web technologies.', features: ['React.js Development', 'Progressive Web Apps', 'E-Commerce Platforms', 'API Development', 'Performance Optimization', 'SEO & Core Web Vitals'], color: '#2563EB', stats: { projects: '80+', satisfaction: '99%' } },
  { id: 'mobile-apps', icon: <FaMobileAlt size={36} />, title: 'Mobile Applications', subtitle: 'Cross-Platform Excellence', desc: 'Native and cross-platform apps built with React Native and Flutter.', features: ['iOS & Android', 'React Native / Flutter', 'App Store Optimization', 'Push Notifications', 'Offline-First', 'In-App Analytics'], color: '#7C3AED', stats: { projects: '35+', satisfaction: '98%' } },
  { id: 'ui-ux', icon: <FaPaintBrush size={36} />, title: 'UI/UX Design', subtitle: 'Human-Centered Design', desc: 'Award-winning design strategically crafted to drive engagement and conversions.', features: ['User Research', 'Wireframing & Prototyping', 'Design Systems', 'Interaction Design', 'Usability Testing', 'Figma/XD Handoff'], color: '#F59E0B', stats: { projects: '60+', satisfaction: '97%' } },
  { id: 'cloud', icon: <FaCloud size={36} />, title: 'Cloud Solutions', subtitle: 'Scalable Infrastructure', desc: 'Enterprise-grade cloud infrastructure on AWS, Azure, and Google Cloud.', features: ['AWS / Azure / GCP', 'Serverless Architecture', 'CI/CD Pipelines', 'Container Orchestration', 'Cloud Migration', 'Security & Compliance'], color: '#06B6D4', stats: { projects: '25+', satisfaction: '99%' } },
  { id: 'custom-software', icon: <FaCode size={36} />, title: 'Custom Software', subtitle: 'Enterprise Solutions', desc: 'Bespoke software to automate, streamline, and transform your business.', features: ['Enterprise Apps', 'CRM & ERP Systems', 'Workflow Automation', 'Analytics Dashboards', 'Third-Party Integrations', 'Legacy Modernization'], color: '#EC4899', stats: { projects: '40+', satisfaction: '98%' } },
  { id: 'strategy', icon: <FaCubes size={36} />, title: 'Digital Strategy', subtitle: 'Data-Driven Growth', desc: 'Strategic consulting that aligns technology with business objectives.', features: ['Digital Transformation', 'Technology Roadmapping', 'Competitive Analysis', 'Growth Hacking', 'SEO & Content', 'Analytics'], color: '#10B981', stats: { projects: '30+', satisfaction: '96%' } },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'Deep dive into goals, audience, and market.' },
  { step: '02', title: 'Design', desc: 'Stunning, user-centric designs validated through testing.' },
  { step: '03', title: 'Develop', desc: 'Robust, scalable solutions with cutting-edge tech.' },
  { step: '04', title: 'Deploy', desc: 'Launch with confidence after rigorous QA.' },
  { step: '05', title: 'Optimize', desc: 'Continuously improve based on data.' },
];

export default function Services() {
  const heroRef = useInView();
  const gridRef = useInView();
  const processRef = useInView();
  const ctaRef = useInView();

  return (
    <>
      <section className="srv-hero bg-mesh" ref={heroRef.ref}>
        <div className="srv-hero__bg bg-grid" />
        <div className="srv-hero__orb srv-hero__orb--1" />
        <div className="srv-hero__orb srv-hero__orb--2" />
        <div className="container">
          <div className={`srv-hero__content ${heroRef.inView ? 'visible' : ''}`}>
            <span className="section-label">Our Services</span>
            <h1 className="srv-hero__title">My <span className="gradient-text">Services</span></h1>
            <p className="srv-hero__subtitle">Things I can build or help you with.</p>
          </div>
        </div>
      </section>

      <section className="srv-list section bg-dots" ref={gridRef.ref}>
        <div className="container">
          <div className="srv-list__items">
            {services.map((s, i) => (
              <div key={s.id} className={`srv-list__item ${gridRef.inView ? 'animate' : ''} ${i % 2 !== 0 ? 'srv-list__item--reverse' : ''}`} style={{ animationDelay: `${i * 0.1}s` }} id={s.id}>
                <div className="srv-list__content">
                  <div className="srv-list__icon" style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
                  <h2>{s.title}</h2>
                  <p className="srv-list__subtitle" style={{ color: s.color }}>{s.subtitle}</p>
                  <p className="srv-list__desc">{s.desc}</p>
                  <ul className="srv-list__features">
                    {s.features.map(f => <li key={f}><FaCheck size={12} color={s.color} /> {f}</li>)}
                  </ul>
                  <Link to="/contact" className="btn btn-primary" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}cc)` }}>
                    Get Started <HiArrowRight />
                  </Link>
                </div>
                <div className="srv-list__visual">
                  <div className="srv-list__stats glass-card">
                    <div className="srv-list__stat">
                      <span style={{ color: s.color }}>{s.stats.projects}</span>
                      <span>Projects</span>
                    </div>
                    <div className="srv-list__divider" />
                    <div className="srv-list__stat">
                      <span style={{ color: s.color }}>{s.stats.satisfaction}</span>
                      <span>Satisfaction</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="srv-process section bg-mesh" ref={processRef.ref}>
        <div className="container">
          <div className={`section-header ${processRef.inView ? 'animate' : ''}`}>
            <span className="section-label">My Process</span>
            <h2 className="section-title">How I Build</h2>
            <p className="section-subtitle">My approach to creating web applications.</p>
          </div>
          <div className="srv-process__grid">
            {process.map((p, i) => (
              <div key={p.step} className={`srv-process__card glass-card ${processRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="srv-process__step">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="srv-cta section" ref={ctaRef.ref}>
        <div className="container">
          <div className={`srv-cta__content glass-card ${ctaRef.inView ? 'animate' : ''}`}>
            <h2>Ready to Talk?</h2>
            <p>Let's discuss how I can help you with your next project.</p>
            <Link to="/contact" className="btn btn-gold">Contact Me <HiArrowRight /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
