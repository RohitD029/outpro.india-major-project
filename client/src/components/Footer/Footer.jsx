import { Link } from 'react-router-dom';
import { FaLinkedinIn, FaXTwitter, FaInstagram, FaGithub } from 'react-icons/fa6';
import { HiPaperAirplane } from 'react-icons/hi2';
import './Footer.css';

const links = {
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Team', to: '/about' },
    { label: 'Careers', to: '#' },
    { label: 'Blog', to: '#' },
  ],
  services: [
    { label: 'Web Development', to: '/services' },
    { label: 'Mobile Apps', to: '/services' },
    { label: 'UI/UX Design', to: '/services' },
    { label: 'Cloud Solutions', to: '/services' },
  ],
  resources: [
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Case Studies', to: '/portfolio' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'Contact', to: '/contact' },
  ],
};

const socials = [
  { icon: <FaLinkedinIn />, label: 'LinkedIn', href: '#' },
  { icon: <FaXTwitter />, label: 'Twitter', href: '#' },
  { icon: <FaInstagram />, label: 'Instagram', href: '#' },
  { icon: <FaGithub />, label: 'GitHub', href: '#' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__gradient-line" />
      <div className="footer__content container">
        <div className="footer__grid">

          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#flg)" />
                <path d="M9 22V10l7 6 7-6v12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <defs><linearGradient id="flg" x1="0" y1="0" x2="32" y2="32"><stop stopColor="#2563EB"/><stop offset="1" stopColor="#7C3AED"/></linearGradient></defs>
              </svg>
              <span className="footer__logo-text">Outpro.<span className="footer__logo-dot">India</span></span>
            </Link>
            <p className="footer__desc">
              Empowering brands through modern, scalable, and high-performance digital solutions.
            </p>
            <div className="footer__social">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="footer__social-link" aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Main Pages</h4>
            {links.company.map((l) => <Link key={l.label} to={l.to} className="footer__link">{l.label}</Link>)}
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Services</h4>
            {links.services.map((l) => <Link key={l.label} to={l.to} className="footer__link">{l.label}</Link>)}
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Resources</h4>
            {links.resources.map((l) => <Link key={l.label} to={l.to} className="footer__link">{l.label}</Link>)}
          </div>

          <div className="footer__newsletter">
            <h4 className="footer__col-title">Stay Updated</h4>
            <p className="footer__newsletter-text">Subscribe for the latest insights.</p>
            <div className="footer__newsletter-form">
              <input type="email" placeholder="Enter your email" className="footer__newsletter-input" />
              <button className="footer__newsletter-btn" aria-label="Subscribe"><HiPaperAirplane size={18} /></button>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Outpro.India. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
