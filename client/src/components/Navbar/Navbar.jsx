import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/testimonials', label: 'Testimonials' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo" id="navbar-logo">
          <div className="navbar__logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="url(#lg)" />
              <path d="M9 22V10l7 6 7-6v12" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <defs><linearGradient id="lg" x1="0" y1="0" x2="32" y2="32"><stop stopColor="#2563EB"/><stop offset="1" stopColor="#7C3AED"/></linearGradient></defs>
            </svg>
          </div>
          <span className="navbar__logo-text">Outpro.<span className="navbar__logo-dot">India</span></span>
        </Link>

        <div className="navbar__links">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`navbar__link ${location.pathname === l.path ? 'navbar__link--active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="navbar__actions">
          <ThemeToggle />
          <Link to="/contact" className="btn btn-primary navbar__cta">Say Hello</Link>
        </div>

        <button
          className="navbar__toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
      </div>

      <div className={`navbar__mobile ${mobileOpen ? 'navbar__mobile--open' : ''}`}>
        <div className="navbar__mobile-inner">
          {navLinks.map((l, i) => (
            <Link
              key={l.path}
              to={l.path}
              className={`navbar__mobile-link ${location.pathname === l.path ? 'navbar__mobile-link--active' : ''}`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {l.label}
            </Link>
          ))}
          <div className="navbar__mobile-theme">
            <ThemeToggle />
          </div>
          <Link to="/contact" className="btn btn-primary navbar__mobile-cta">
            Say Hello
          </Link>
        </div>
      </div>
    </nav>
  );
}
