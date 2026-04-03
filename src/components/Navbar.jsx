import { useEffect, useState } from 'react';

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
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            width: 38, height: 38,
            background: 'linear-gradient(135deg,#00f5ff22,#a855f722)',
            border: '1.5px solid rgba(0,245,255,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
          }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '0.9rem', fontWeight: 700, color: 'var(--cyan)' }}>X</span>
          </div>
          <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.05em', color: 'var(--text)' }}>
            <span style={{ color: 'var(--cyan)' }}>X</span>nity
          </span>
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
