import { useRef, useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import './Testimonials.css';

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

const testimonials = [
  { name: 'Priya Sharma', role: 'CEO', company: 'TechFlow Solutions', text: 'Outpro.India transformed our digital presence completely. Their attention to detail and technical excellence exceeded our expectations. Our web traffic increased by 340% within three months of launch.', rating: 5, avatar: 'PS', color: '#2563EB' },
  { name: 'Rajesh Kumar', role: 'Founder', company: 'GrowthMinds', text: 'The team delivered a world-class mobile application that our users absolutely love. Their process was transparent, collaborative, and incredibly efficient. We could not be happier.', rating: 5, avatar: 'RK', color: '#7C3AED' },
  { name: 'Anita Desai', role: 'CTO', company: 'InnovateCorp', text: 'Working with Outpro.India was a game-changer. They brought both creativity and strong engineering to deliver a platform that scales beautifully under heavy load.', rating: 5, avatar: 'AD', color: '#F59E0B' },
  { name: 'Vikash Mehta', role: 'VP Product', company: 'NexaVentures', text: 'The UI/UX design they created for our SaaS platform was exceptional. User engagement went up 200% and churn dropped by 35%. Highly recommend Outpro.India.', rating: 5, avatar: 'VM', color: '#10B981' },
  { name: 'Sunita Rao', role: 'Director', company: 'CloudPeak Systems', text: 'Our cloud migration was handled flawlessly by the Outpro team. Zero downtime, 40% cost reduction, and dramatically improved performance. Outstanding work!', rating: 5, avatar: 'SR', color: '#EC4899' },
  { name: 'Amit Patel', role: 'CEO', company: 'DataSphere Analytics', text: 'The custom dashboard they built processes millions of data points in real-time. Their technical depth and problem-solving ability are truly remarkable.', rating: 5, avatar: 'AP', color: '#06B6D4' },
  { name: 'Kavita Singh', role: 'Marketing Head', company: 'BrightEdge', text: 'The website redesign increased our lead generation by 250%. The team understood our brand and translated it into a stunning digital experience.', rating: 5, avatar: 'KS', color: '#F97316' },
  { name: 'Deepak Joshi', role: 'COO', company: 'UrbanFlow', text: 'Our food delivery app built by Outpro handles 5000+ orders daily with zero issues. The real-time tracking is seamless and our customers love it.', rating: 4, avatar: 'DJ', color: '#8B5CF6' },
];

export default function Testimonials() {
  const heroRef = useInView();
  const gridRef = useInView();

  return (
    <>
      <section className="test-hero bg-mesh" ref={heroRef.ref}>
        <div className="test-hero__bg bg-grid" />
        <div className="test-hero__orb test-hero__orb--1" />
        <div className="test-hero__orb test-hero__orb--2" />
        <div className="container">
          <div className={`test-hero__content ${heroRef.inView ? 'visible' : ''}`}>
            <h1 className="test-hero__title">Feedback & <span className="gradient-text">Recommendations</span></h1>
            <p className="test-hero__subtitle">What people say about my work.</p>
          </div>
        </div>
      </section>

      <section className="test-grid section bg-dots" ref={gridRef.ref}>
        <div className="container">
          <div className="test-grid__items">
            {testimonials.map((t, i) => (
              <div key={t.name} className={`test-grid__card glass-card ${gridRef.inView ? 'animate' : ''}`} style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="test-grid__stars">
                  {[...Array(5)].map((_, j) => <FaStar key={j} size={14} color={j < t.rating ? '#F59E0B' : '#374151'} />)}
                </div>
                <p className="test-grid__text">"{t.text}"</p>
                <div className="test-grid__author">
                  <div className="test-grid__avatar" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}>{t.avatar}</div>
                  <div>
                    <h4>{t.name}</h4>
                    <p>{t.role}, {t.company}</p>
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
