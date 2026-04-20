import { useRef, useState, useEffect } from 'react';
import './Portfolio.css';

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

const categories = ['All', 'Web Development', 'Mobile App', 'UI/UX Design', 'Cloud Solutions', 'Custom Software'];

const projects = [
  { title: 'E-Commerce Platform', cat: 'Web Development', desc: 'Full-stack e-commerce solution with real-time inventory, payment gateway, and 99.9% uptime.', grad: 'linear-gradient(135deg, #667eea, #764ba2)', techs: ['React', 'Node.js', 'MongoDB', 'Stripe'], kpis: [{ label: 'Revenue Increase', value: '+200%' }, { label: 'Page Load', value: '1.2s' }] },
  { title: 'FinTech Dashboard', cat: 'UI/UX Design', desc: 'An intuitive financial analytics dashboard serving 50K+ daily active users with real-time data.', grad: 'linear-gradient(135deg, #f093fb, #f5576c)', techs: ['Figma', 'React', 'D3.js', 'Firebase'], kpis: [{ label: 'Daily Users', value: '50K+' }, { label: 'Engagement', value: '+180%' }] },
  { title: 'HealthCare App', cat: 'Mobile App', desc: 'HIPAA-compliant telehealth platform connecting patients with doctors seamlessly.', grad: 'linear-gradient(135deg, #4facfe, #00f2fe)', techs: ['React Native', 'Node.js', 'PostgreSQL', 'WebRTC'], kpis: [{ label: 'App Rating', value: '4.9★' }, { label: 'Downloads', value: '100K+' }] },
  { title: 'Cloud Migration', cat: 'Cloud Solutions', desc: 'Migrated enterprise infrastructure from on-premise to AWS with zero downtime.', grad: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', techs: ['AWS', 'Docker', 'Kubernetes', 'Terraform'], kpis: [{ label: 'Cost Savings', value: '40%' }, { label: 'Uptime', value: '99.99%' }] },
  { title: 'SaaS CRM Platform', cat: 'Custom Software', desc: 'Custom CRM built for a sales team of 500+ managing 10K+ leads simultaneously.', grad: 'linear-gradient(135deg, #ffecd2, #fcb69f)', techs: ['React', 'Express', 'MongoDB', 'Redis'], kpis: [{ label: 'Lead Conversion', value: '+65%' }, { label: 'Users', value: '500+' }] },
  { title: 'Food Delivery App', cat: 'Mobile App', desc: 'Full-featured food delivery app with real-time tracking and in-app payments.', grad: 'linear-gradient(135deg, #a1c4fd, #c2e9fb)', techs: ['Flutter', 'Node.js', 'MongoDB', 'Stripe'], kpis: [{ label: 'Orders/Day', value: '5K+' }, { label: 'Rating', value: '4.8★' }] },
  { title: 'Corporate Website', cat: 'Web Development', desc: 'Premium corporate website with 95+ PageSpeed score and advanced animations.', grad: 'linear-gradient(135deg, #89f7fe, #66a6ff)', techs: ['React', 'GSAP', 'Node.js', 'MongoDB'], kpis: [{ label: 'PageSpeed', value: '97' }, { label: 'Leads', value: '+150%' }] },
  { title: 'Brand Identity System', cat: 'UI/UX Design', desc: 'Complete brand identity redesign including logo, colors, typography, and guidelines.', grad: 'linear-gradient(135deg, #fdcbf1, #e6dee9)', techs: ['Figma', 'Illustrator', 'After Effects'], kpis: [{ label: 'Brand Recall', value: '+75%' }, { label: 'Consistency', value: '100%' }] },
  { title: 'IoT Dashboard', cat: 'Cloud Solutions', desc: 'Real-time IoT monitoring dashboard processing 1M+ data points per minute.', grad: 'linear-gradient(135deg, #d299c2, #fef9d7)', techs: ['React', 'AWS IoT', 'TimescaleDB', 'Grafana'], kpis: [{ label: 'Data Points', value: '1M+/min' }, { label: 'Latency', value: '<50ms' }] },
];

export default function Portfolio() {
  const heroRef = useInView();
  const gridRef = useInView();
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? projects : projects.filter(p => p.cat === filter);

  return (
    <>
      <section className="port-hero bg-mesh" ref={heroRef.ref}>
        <div className="port-hero__bg bg-grid" />
        <div className="port-hero__orb port-hero__orb--1" />
        <div className="port-hero__orb port-hero__orb--2" />
        <div className="container">
          <div className={`port-hero__content ${heroRef.inView ? 'visible' : ''}`}>
            <span className="section-label">My Portfolio</span>
            <h1 className="port-hero__title">Projects That <span className="gradient-text">Speak Results</span></h1>
            <p className="port-hero__subtitle">Explore some projects I have built while learning.</p>
          </div>
        </div>
      </section>

      <section className="port-grid section bg-dots" ref={gridRef.ref}>
        <div className="container">
          <div className="port-grid__filters">
            {categories.map(c => (
              <button key={c} className={`port-grid__filter ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="port-grid__items">
            {filtered.map((p, i) => (
              <div key={p.title} className={`port-grid__card ${gridRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="port-grid__img" style={{ background: p.grad }}>
                  <div className="port-grid__overlay">
                    <span className="port-grid__cat">{p.cat}</span>
                    <div className="port-grid__kpis">
                      {p.kpis.map(k => (
                        <div key={k.label} className="port-grid__kpi">
                          <span className="port-grid__kpi-value">{k.value}</span>
                          <span className="port-grid__kpi-label">{k.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="port-grid__info">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="port-grid__techs">
                    {p.techs.map(t => <span key={t} className="port-grid__tech">{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
