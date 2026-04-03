import { useScrollReveal } from '../hooks/useScrollReveal';

/* ── SVG Icons ── */
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);
const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);
const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
const EmailIcon  = () => <svg width="15" height="15" fill="var(--cyan)"   viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>;
const PhoneIcon  = () => <svg width="15" height="15" fill="var(--purple)" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>;
const MapIcon    = () => <svg width="15" height="15" fill="var(--green)"  viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>;
const LIIcon     = () => <svg width="15" height="15" fill="#0077b5"       viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;

/* ── Contact row ── */
function ContactRow({ iconBg, iconBorder, Icon, label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'start', gap: '0.9rem' }}>
      <div style={{ width: 36, height: 36, background: iconBg, border: `1px solid ${iconBorder}`, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
        <Icon />
      </div>
      <div>
        <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.1em', marginBottom: '0.2rem' }}>{label}</div>
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  const leftRef  = useScrollReveal();
  const midRef   = useScrollReveal();
  const rightRef = useScrollReveal();

  const navLinks = [
    { href: '#about',      label: 'About Xnity' },
    { href: '#hackathons', label: 'Hackathons' },
    { href: '#team',       label: 'Team Members' },
    { href: '#faq',        label: 'FAQ' },
    { href: '#join',       label: 'Join Xnity' },
  ];

  const today = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  return (
    <footer id="contact">
      {/* Top section */}
      <div style={{ padding: '5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem' }}>

            {/* Brand */}
            <div className="reveal-left" ref={leftRef}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
                <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg,rgba(0,245,255,0.15),rgba(168,85,247,0.15))', border: '1.5px solid rgba(0,245,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }}>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: '1rem', fontWeight: 700, color: 'var(--cyan)' }}>X</span>
                </div>
                <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '1.2rem' }}>
                  <span style={{ color: 'var(--cyan)' }}>X</span>nity Community
                </span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Empowering Marwadi University students to build, hack, and innovate. One hackathon at a time.
              </p>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                {[
                  { href: 'https://linkedin.com',  Icon: LinkedInIcon,  title: 'LinkedIn'   },
                  { href: 'https://instagram.com', Icon: InstagramIcon, title: 'Instagram'  },
                  { href: 'https://github.com',    Icon: GitHubIcon,    title: 'GitHub'     },
                  { href: 'https://twitter.com',   Icon: TwitterIcon,   title: 'Twitter/X'  },
                ].map(s => (
                  <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="social-link" title={s.title}>
                    <s.Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="reveal" ref={midRef} style={{ animationDelay: '0.2s' }}>
              <h4 style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Quick Links</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {navLinks.map(l => (
                  <a key={l.href} href={l.href}
                    style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--cyan)'}
                    onMouseOut={e  => e.currentTarget.style.color = 'var(--muted)'}
                    onClick={e => { e.preventDefault(); document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' }); }}>
                    <span style={{ color: 'var(--cyan)', fontSize: '0.7rem' }}>▶</span> {l.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact info */}
            <div className="reveal-right" ref={rightRef}>
              <h4 style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Get in Touch</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                <ContactRow iconBg="rgba(0,245,255,0.1)" iconBorder="rgba(0,245,255,0.2)" Icon={EmailIcon} label="EMAIL">
                  <a href="mailto:xnity@marwadiuniversity.ac.in"
                    style={{ color: 'var(--text)', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--cyan)'}
                    onMouseOut={e  => e.currentTarget.style.color = 'var(--text)'}>
                    xnity@marwadiuniversity.ac.in
                  </a>
                </ContactRow>

                <ContactRow iconBg="rgba(168,85,247,0.1)" iconBorder="rgba(168,85,247,0.2)" Icon={PhoneIcon} label="PHONE / WHATSAPP">
                  <a href="tel:+919876543210" style={{ color: 'var(--text)', textDecoration: 'none', fontSize: '0.88rem', display: 'block', transition: 'color 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--purple)'}
                    onMouseOut={e  => e.currentTarget.style.color = 'var(--text)'}>
                    +91 98765 43210
                  </a>
                  <a href="tel:+919876543211" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.82rem', transition: 'color 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--purple)'}
                    onMouseOut={e  => e.currentTarget.style.color = 'var(--muted)'}>
                    +91 98765 43211
                  </a>
                </ContactRow>

                <ContactRow iconBg="rgba(0,255,136,0.1)" iconBorder="rgba(0,255,136,0.2)" Icon={MapIcon} label="ADDRESS">
                  <span style={{ color: 'var(--text)', fontSize: '0.88rem', lineHeight: 1.5 }}>
                    Marwadi University, Rajkot<br />Gujarat – 360003, India
                  </span>
                </ContactRow>

                <ContactRow iconBg="rgba(0,119,181,0.15)" iconBorder="rgba(0,119,181,0.3)" Icon={LIIcon} label="LINKEDIN">
                  <a href="https://linkedin.com/company/xnity-community" target="_blank" rel="noreferrer"
                    style={{ color: '#0077b5', textDecoration: 'none', fontSize: '0.88rem', transition: 'opacity 0.3s' }}
                    onMouseOver={e => e.currentTarget.style.opacity = '0.7'}
                    onMouseOut={e  => e.currentTarget.style.opacity = '1'}>
                    linkedin.com/company/xnity
                  </a>
                </ContactRow>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding: '1.5rem 0' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', color: 'var(--muted)' }}>
            © 2025 Xnity Community • Marwadi University, Rajkot
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            Built with <span style={{ color: '#e25555' }}>♥</span> by Xnity Core Team
          </div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem', color: 'rgba(0,245,255,0.4)' }}>
            v3.0 • {today}
          </div>
        </div>
      </div>
    </footer>
  );
}
