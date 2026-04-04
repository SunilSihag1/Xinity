import { useEffect, useState } from 'react';
import logo from '../assets/xinity_logo.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Hackathons', href: '#hackathons' },
    { label: 'Team', href: '#team' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src={logo} alt="logo" style={{ width: 150, height: 60 }} />
        </a>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
          {/* Mobile menu */}
          <div className={`nav-menu ${menuOpen ? 'open' : ''}`}>
            {links.map(l => (
              <a key={l.href} href={l.href} className="nav-link"
                onClick={(e) => { e.preventDefault(); handleNav(l.href); }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Desktop links */}
        <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="nav-link"
              onClick={(e) => { e.preventDefault(); handleNav(l.href); }}>
              {l.label}
            </a>
          ))}
          <a href="#join" className="btn-primary"
            style={{ padding: '0.5rem 1.4rem', fontSize: '0.72rem' }}
            onClick={(e) => { e.preventDefault(); handleNav('#join'); }}>
            Join Us
          </a>
        </div>

      </div>
    </nav>
  );
}
