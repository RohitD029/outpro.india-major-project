import { useRef, useState, useEffect } from 'react';
import { FaStar, FaBolt, FaUsers, FaShieldAlt } from 'react-icons/fa';
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import './About.css';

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

const values = [
  { icon: <FaStar size={24} />, title: 'Excellence', desc: 'We pursue perfection in every pixel and line of code.', color: '#F59E0B' },
  { icon: <FaBolt size={24} />, title: 'Innovation', desc: 'We embrace cutting-edge technologies and creative solutions.', color: '#2563EB' },
  { icon: <FaUsers size={24} />, title: 'Collaboration', desc: 'We work as an extension of your team with full transparency.', color: '#10B981' },
  { icon: <FaShieldAlt size={24} />, title: 'Integrity', desc: 'We build trust through honesty and delivering on promises.', color: '#7C3AED' },
];

const team = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', bio: 'Visionary leader with 15+ years in digital transformation.', avatar: 'AM', gradient: 'linear-gradient(135deg, #2563EB, #7C3AED)' },
  { name: 'Sneha Patel', role: 'CTO', bio: 'Full-stack architect specializing in scalable cloud-native apps.', avatar: 'SP', gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)' },
  { name: 'Vikram Singh', role: 'Head of Design', bio: 'Award-winning designer creating intuitive global experiences.', avatar: 'VS', gradient: 'linear-gradient(135deg, #10B981, #06B6D4)' },
  { name: 'Kavitha Nair', role: 'VP Engineering', bio: 'Engineering leader driving excellence across 50+ projects.', avatar: 'KN', gradient: 'linear-gradient(135deg, #EC4899, #8B5CF6)' },
  { name: 'Rohan Gupta', role: 'Head of Strategy', bio: 'Helping businesses identify digital growth opportunities.', avatar: 'RG', gradient: 'linear-gradient(135deg, #F97316, #FBBF24)' },
  { name: 'Meera Joshi', role: 'Lead PM', bio: 'Agile certified PM ensuring on-time delivery always.', avatar: 'MJ', gradient: 'linear-gradient(135deg, #14B8A6, #2563EB)' },
];

const milestones = [
  { year: '2012', title: 'Founded', desc: 'Started with 3 passionate developers in Bangalore.' },
  { year: '2015', title: 'Enterprise Client', desc: 'Secured our first Fortune 500 contract.' },
  { year: '2018', title: 'Global Expansion', desc: 'Opened offices in Dubai and Singapore.' },
  { year: '2020', title: '100+ Projects', desc: 'Delivered 100th successful project milestone.' },
  { year: '2023', title: 'AWS Partner', desc: 'Became an official AWS Advanced Partner.' },
  { year: '2025', title: '50+ Team', desc: 'Grew to a world-class team of 50+ experts.' },
];

export default function About() {
  const storyRef = useInView();
  const missionRef = useInView();
  const valuesRef = useInView();
  const teamRef = useInView();
  const timelineRef = useInView();

  return (
    <>
      <section className="about-hero bg-mesh">
        <div className="about-hero__bg bg-grid" />
        <div className="about-hero__orb about-hero__orb--1" />
        <div className="about-hero__orb about-hero__orb--2" />
        <div className="container">
          <div className="about-hero__content">
            <span className="section-label">About Us</span>
            <h1 className="about-hero__title">Welcome to <span className="gradient-text">Outpro.India</span></h1>
            <p className="about-hero__subtitle">A premier technology agency dedicated to building scalable, high-performance digital experiences.</p>
          </div>
        </div>
      </section>

      <section className="about-story section bg-dots" ref={storyRef.ref}>
        <div className="container">
          <div className={`about-story__grid ${storyRef.inView ? 'visible' : ''}`}>
            <div className="about-story__content">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">From Vision to Reality</h2>
              <p className="about-story__text">Founded with a vision to revolutionize digital presence, we specialize in corporate web solutions that act as powerful sales-optimized identities.</p>
              <p className="about-story__text">Our cross-functional teams of engineers, designers, and strategists work collaboratively to transform complex business challenges into seamless user experiences.</p>
              <p className="about-story__text">We aim to foster long-term partnerships by providing performant, secure, and future-proof digital products.</p>
            </div>
            <div className="about-story__visual">
              {[{ n: '100+', l: 'Projects Built' }, { n: '10+', l: 'Years Experience' }, { n: '50+', l: 'Happy Clients' }, { n: '50+', l: 'Awards Won' }].map(s => (
                <div key={s.l} className="about-story__card">
                  <div className="about-story__card-num">{s.n}</div>
                  <div className="about-story__card-label">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission section" ref={missionRef.ref}>
        <div className="container">
          <div className={`about-mission__grid ${missionRef.inView ? 'visible' : ''}`}>
            <div className="about-mission__card glass-card">
              <div className="about-mission__icon" style={{ background: 'rgba(37,99,235,0.15)', color: '#60A5FA' }}>🌍</div>
              <h3>Our Mission</h3>
              <p>To empower organizations with scalable technology solutions that drive sustainable business growth and competitive advantage.</p>
            </div>
            <div className="about-mission__card glass-card">
              <div className="about-mission__icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#FBBF24' }}>👁️</div>
              <h3>Our Vision</h3>
              <p>To be the leading digital transformation partner recognized globally for innovation, excellence, and tangible results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section bg-mesh" ref={valuesRef.ref}>
        <div className="container">
          <div className={`section-header ${valuesRef.inView ? 'animate' : ''}`}>
            <span className="section-label">Our Values</span>
            <h2 className="section-title">What Drives Us</h2>
            <p className="section-subtitle">The core principles that drive our engineering and design practices.</p>
          </div>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <div key={v.title} className={`about-values__card glass-card ${valuesRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="about-values__icon" style={{ color: v.color, background: `${v.color}15` }}>{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team section bg-dots" ref={teamRef.ref}>
        <div className="container">
          <div className={`section-header ${teamRef.inView ? 'animate' : ''}`}>
            <span className="section-label">Our Team</span>
            <h2 className="section-title">Meet the Minds Behind the Magic</h2>
            <p className="section-subtitle">A diverse team of experts passionate about building the future.</p>
          </div>
          <div className="about-team__grid">
            {team.map((m, i) => (
              <div key={m.name} className={`about-team__card ${teamRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="about-team__avatar" style={{ background: m.gradient }}>{m.avatar}</div>
                <h3>{m.name}</h3>
                <p className="about-team__role">{m.role}</p>
                <p className="about-team__bio">{m.bio}</p>
                <div className="about-team__socials">
                  <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                  <a href="#" aria-label="Twitter"><FaXTwitter /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-timeline section" ref={timelineRef.ref}>
        <div className="container">
          <div className={`section-header ${timelineRef.inView ? 'animate' : ''}`}>
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">Milestones That Define Us</h2>
          </div>
          <div className="about-timeline__track">
            <div className="about-timeline__line" />
            {milestones.map((m, i) => (
              <div key={m.year} className={`about-timeline__item ${i % 2 === 0 ? 'left' : 'right'} ${timelineRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="about-timeline__dot" />
                <div className="about-timeline__card glass-card">
                  <span className="about-timeline__year">{m.year}</span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
