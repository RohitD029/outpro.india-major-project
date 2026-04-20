import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiLightningBolt, HiBriefcase, HiChat } from 'react-icons/hi';
import { FaLaptopCode, FaMobileAlt, FaPaintBrush, FaCloud, FaCode, FaCubes } from 'react-icons/fa';
import './Home.css';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(target, duration = 2000, suffix = '') {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const animate = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
          if (p < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return { count, ref, display: `${count}${suffix}` };
}

const services = [
  { icon: <FaLaptopCode size={28} />, title: 'Web Development', desc: 'High-performance websites built with React and modern technologies.', color: '#2563EB' },
  { icon: <FaMobileAlt size={28} />, title: 'Mobile Apps', desc: 'Cross-platform mobile apps for iOS and Android.', color: '#7C3AED' },
  { icon: <FaPaintBrush size={28} />, title: 'UI/UX Design', desc: 'Pixel-perfect designs that convert visitors into customers.', color: '#F59E0B' },
  { icon: <FaCloud size={28} />, title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure on AWS, Azure, and GCP.', color: '#06B6D4' },
  { icon: <FaCode size={28} />, title: 'Custom Software', desc: 'Bespoke enterprise solutions tailored to your needs.', color: '#EC4899' },
  { icon: <FaCubes size={28} />, title: 'Digital Strategy', desc: 'Data-driven strategies for market leadership.', color: '#10B981' },
];

const portfolio = [
  { title: 'E-Commerce Platform', cat: 'Web Development', desc: 'Full-stack e-commerce with 200% revenue increase.', grad: 'linear-gradient(135deg, #667eea, #764ba2)', stat: '+200% Revenue' },
  { title: 'FinTech Dashboard', cat: 'UI/UX Design', desc: 'Financial analytics dashboard serving 50K+ users.', grad: 'linear-gradient(135deg, #f093fb, #f5576c)', stat: '50K+ Users' },
  { title: 'HealthCare App', cat: 'Mobile App', desc: 'HIPAA-compliant telehealth platform.', grad: 'linear-gradient(135deg, #4facfe, #00f2fe)', stat: '4.9★ Rating' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'CEO, TechFlow', text: 'Outpro.India transformed our digital presence completely. Our web traffic increased by 340% within three months.', avatar: 'PS', color: '#2563EB' },
  { name: 'Rajesh Kumar', role: 'Founder, GrowthMinds', text: 'The team delivered a world-class app that our users love. Transparent, collaborative, and efficient.', avatar: 'RK', color: '#7C3AED' },
  { name: 'Anita Desai', role: 'CTO, InnovateCorp', text: 'A game-changer. They brought both creativity and strong engineering to deliver a scalable platform.', avatar: 'AD', color: '#F59E0B' },
];

const technologies = ['React', 'Node.js', 'Express', 'MongoDB', 'HTML5', 'CSS3'];

export default function Home() {
  const heroRef = useInView(0.1);
  const servRef = useInView(0.1);
  const statsRef = useInView(0.1);
  const portRef = useInView(0.1);
  const testRef = useInView(0.1);
  const ctaRef = useInView(0.1);
  const s1 = useCountUp(10, 2000, '+');
  const s2 = useCountUp(5, 2000, '+');
  const s3 = useCountUp(1, 2000);
  const s4 = useCountUp(2, 2000);
  const [activeT, setActiveT] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setActiveT(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(iv);
  }, []);

  return (
    <>

      <section className="hero bg-mesh" id="hero" ref={heroRef.ref}>
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__grid-bg bg-grid" />
        <div className="hero__container container">
          <div className={`hero__content ${heroRef.inView ? 'visible' : ''}`}>
            <div className="hero__badge"><span className="hero__badge-dot" />Corporate Digital Presence</div>
            <h1 className="hero__title">
              Empowering <span className="hero__highlight">Digital</span><br />
              <span className="hero__accent">Transformation</span>
            </h1>
            <p className="hero__subtitle">
              We are an elite digital agency creating premium, high-performance, and scalable solutions that drive outsized growth.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn-primary hero__btn">Start a Project <HiArrowRight /></Link>
              <Link to="/portfolio" className="btn btn-secondary hero__btn">View Portfolio</Link>
            </div>
            <div className="hero__trust">
              <div className="hero__trust-logos">{technologies.map(c => <span key={c} className="hero__trust-logo">{c}</span>)}</div>
              <p className="hero__trust-text">Technologies We Master</p>
            </div>
          </div>
          <div className={`hero__visual ${heroRef.inView ? 'visible' : ''}`}>
            <div className="hero__card-stack">
              <div className="hero__float-card hero__float-card--1">
                <div className="hero__float-icon" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
                  <HiLightningBolt size={22} color="#fff" />
                </div>
                <div><div className="hero__float-label">Performance</div><div className="hero__float-value">99.9%</div></div>
              </div>
              <div className="hero__float-card hero__float-card--2">
                <div className="hero__float-icon" style={{ background: 'linear-gradient(135deg, #F59E0B, #EF4444)' }}>
                  <HiBriefcase size={22} color="#fff" />
                </div>
                <div><div className="hero__float-label">Client Rating</div><div className="hero__float-value">4.9/5.0</div></div>
              </div>
              <div className="hero__float-card hero__float-card--3">
                <div className="hero__float-icon" style={{ background: 'linear-gradient(135deg, #10B981, #06B6D4)' }}>
                  <HiChat size={22} color="#fff" />
                </div>
                <div><div className="hero__float-label">Projects Built</div><div className="hero__float-value">10+</div></div>
              </div>
              <div className="hero__glow" />
            </div>
          </div>
        </div>
        <div className="hero__scroll"><div className="hero__scroll-line" /></div>
      </section>


      <section className="home-services section bg-dots" id="services-section" ref={servRef.ref}>
        <div className="container">
          <div className={`section-header ${servRef.inView ? 'animate' : ''}`}>
            <span className="section-label"><HiLightningBolt /> What We Do</span>
            <h2 className="section-title">Services That Drive Results</h2>
            <p className="section-subtitle">Comprehensive solutions tailored for market leadership.</p>
          </div>
          <div className="home-services__grid">
            {services.map((s, i) => (
              <div key={s.title} className={`home-services__card glass-card ${servRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="home-services__icon" style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to="/services" className="home-services__link" style={{ color: s.color }}>Learn More <HiArrowRight /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="home-stats section" id="stats-section" ref={statsRef.ref}>
        <div className="home-stats__bg" />
        <div className="container">
          <div className="home-stats__grid">
            {[
              { ...s1, label: 'Projects Built' },
              { ...s2, label: 'Enterprise Clients' },
              { ...s3, label: 'Awards Won' },
              { ...s4, label: 'Years of Excellence' },
            ].map((s, i) => (
              <div key={i} className="home-stats__item" ref={s.ref}>
                <span className="home-stats__number">{s.display}</span>
                <span className="home-stats__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="home-portfolio section bg-mesh" id="portfolio-section" ref={portRef.ref}>
        <div className="container">
          <div className={`section-header ${portRef.inView ? 'animate' : ''}`}>
            <span className="section-label"><HiBriefcase /> Our Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Explore how we've helped leading brands achieve digital excellence.</p>
          </div>
          <div className="home-portfolio__grid">
            {portfolio.map((p, i) => (
              <div key={p.title} className={`home-portfolio__card ${portRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="home-portfolio__img" style={{ background: p.grad }}>
                  <div className="home-portfolio__overlay">
                    <span className="home-portfolio__cat">{p.cat}</span>
                    <span className="home-portfolio__stat">{p.stat}</span>
                  </div>
                </div>
                <div className="home-portfolio__info">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/portfolio" className="btn btn-secondary">View All Projects <HiArrowRight /></Link>
          </div>
        </div>
      </section>


      <section className="home-testimonials section bg-dots" id="testimonials-section" ref={testRef.ref}>
        <div className="container">
          <div className={`section-header ${testRef.inView ? 'animate' : ''}`}>
            <span className="section-label"><HiChat /> Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle">Real stories from real clients who trusted us.</p>
          </div>
          <div className="home-testimonials__carousel">
            {testimonials.map((t, i) => (
              <div key={t.name} className={`home-testimonials__card glass-card ${i === activeT ? 'active' : ''}`}>
                <p className="home-testimonials__text">"{t.text}"</p>
                <div className="home-testimonials__author">
                  <div className="home-testimonials__avatar" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}>{t.avatar}</div>
                  <div><h4>{t.name}</h4><p>{t.role}</p></div>
                </div>
              </div>
            ))}
          </div>
          <div className="home-testimonials__dots">
            {testimonials.map((_, i) => (
              <button key={i} className={`home-testimonials__dot ${i === activeT ? 'active' : ''}`} onClick={() => setActiveT(i)} aria-label={`Testimonial ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>


      <section className="home-cta section" id="cta-section" ref={ctaRef.ref}>
        <div className="home-cta__orb home-cta__orb--1" />
        <div className="home-cta__orb home-cta__orb--2" />
        <div className="container">
          <div className={`home-cta__content ${ctaRef.inView ? 'animate' : ''}`}>
            <span className="section-label">Ready to Start?</span>
            <h2 className="home-cta__title">Let's Build Something<br /><span className="gradient-text">Extraordinary Together</span></h2>
            <p className="home-cta__subtitle">Transform your digital vision into reality. Get in touch today.</p>
            <div className="home-cta__actions">
              <Link to="/contact" className="btn btn-gold">Get a Free Consultation <HiArrowRight /></Link>
              <Link to="/services" className="btn btn-secondary">Explore Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
