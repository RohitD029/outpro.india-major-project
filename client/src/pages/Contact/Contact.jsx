import { useRef, useState, useEffect } from 'react';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { FaLinkedinIn, FaXTwitter, FaInstagram } from 'react-icons/fa6';
import './Contact.css';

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

const serviceOptions = [
  { value: 'web-development', label: 'Web Development' },
  { value: 'mobile-apps', label: 'Mobile Applications' },
  { value: 'ui-ux-design', label: 'UI/UX Design' },
  { value: 'cloud-solutions', label: 'Cloud Solutions' },
  { value: 'custom-software', label: 'Custom Software' },
  { value: 'digital-strategy', label: 'Digital Strategy' },
  { value: 'other', label: 'Other' },
];

export default function Contact() {
  const heroRef = useInView();
  const formRef = useInView();
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: 'other', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ loading: false, success: true, error: '' });
        setForm({ name: '', email: '', phone: '', company: '', service: 'other', message: '' });
      } else {
        setStatus({ loading: false, success: false, error: data.message || 'Something went wrong' });
      }
    } catch {
      setStatus({ loading: false, success: false, error: 'Failed to connect. Please try again later.' });
    }
  };

  return (
    <>
      <section className="contact-hero bg-mesh" ref={heroRef.ref}>
        <div className="contact-hero__bg bg-grid" />
        <div className="contact-hero__orb contact-hero__orb--1" />
        <div className="contact-hero__orb contact-hero__orb--2" />
        <div className="container">
          <div className={`contact-hero__content ${heroRef.inView ? 'visible' : ''}`}>
            <span className="section-label">Get in Touch</span>
            <h1 className="contact-hero__title">Let's Start a <span className="gradient-text">Conversation</span></h1>
            <p className="contact-hero__subtitle">Ready to accelerate your digital transformation? Reach out to our experts.</p>
          </div>
        </div>
      </section>

      <section className="contact-main section bg-dots" ref={formRef.ref}>
        <div className="container">
          <div className={`contact-main__grid ${formRef.inView ? 'visible' : ''}`}>

            <div className="contact-form glass-card">
              <h2>Send Me a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
                  </div>
                  <div className="contact-form__group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="john@company.com" required />
                  </div>
                </div>
                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                  </div>
                  <div className="contact-form__group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" value={form.company} onChange={handleChange} placeholder="Your Company" />
                  </div>
                </div>
                <div className="contact-form__group">
                  <label htmlFor="service">Service Interested In</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange}>
                    {serviceOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div className="contact-form__group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your project..." rows={5} required />
                </div>
                <button type="submit" className="btn btn-primary contact-form__submit" disabled={status.loading}>
                  {status.loading ? 'Sending...' : 'Send Message'}
                </button>
                {status.success && <p className="contact-form__success">✓ Thank you! Our team will get back to you shortly.</p>}
                {status.error && <p className="contact-form__error">{status.error}</p>}
              </form>
            </div>


            <div className="contact-info">
              <div className="contact-info__card glass-card">
                <div className="contact-info__icon" style={{ background: 'rgba(37,99,235,0.15)', color: '#60A5FA' }}><HiMail size={24} /></div>
                <h3>Email</h3>
                <p>hello@outpro.india</p>
              </div>
              <div className="contact-info__card glass-card">
                <div className="contact-info__icon" style={{ background: 'rgba(16,185,129,0.15)', color: '#34D399' }}><HiLocationMarker size={24} /></div>
                <h3>Location</h3>
                <p>Tech Park, Sector 4</p>
                <p>Bangalore, KA 560001, India</p>
              </div>
              <div className="contact-info__social">
                <h3>Follow Us</h3>
                <div className="contact-info__social-links">
                  <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                  <a href="#" aria-label="Twitter"><FaXTwitter /></a>
                  <a href="#" aria-label="Instagram"><FaInstagram /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
