import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Join() {
  const ref = useScrollReveal();
  const [email, setEmail]   = useState('');
  const [msg,   setMsg]     = useState(null); // { text, error }

  const handleJoin = () => {
    if (!email || !email.includes('@')) {
      setMsg({ text: '⚠ Please enter a valid email address.', error: true });
      return;
    }
    setMsg({ text: '✓ Welcome to Xnity! Check your inbox for confirmation.', error: false });
    setEmail('');
    setTimeout(() => setMsg(null), 4000);
  };

  return (
    <section id="join" style={{ padding: '6rem 0', background: 'var(--surface)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,245,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 768, margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
        <div className="reveal" ref={ref}>
          <div className="section-tag" style={{ justifyContent: 'center', marginBottom: '1rem' }}>Get Involved</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>
            Ready to <span style={{ color: 'var(--cyan)' }}>Build</span> Something{' '}
            <span style={{ color: 'var(--purple)' }}>Epic?</span>
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: '2.5rem', lineHeight: 1.8, fontSize: '1rem' }}>
            Whether you're a coder, designer, problem-solver, or just curious — there's a place for you in Xnity.
            Drop your email and we'll keep you posted on upcoming hackathons and workshops.
          </p>

          {/* Email input row */}
          <div style={{ display: 'flex', maxWidth: 500, margin: '0 auto 1rem', flexWrap: 'wrap' }}>
            <input
              className="input-field"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={{ flex: 1, minWidth: 200, borderRight: 'none' }}
              onKeyDown={e => e.key === 'Enter' && handleJoin()}
            />
            <button className="btn-primary" onClick={handleJoin} style={{ whiteSpace: 'nowrap', borderLeft: 'none' }}>
              Join Xnity →
            </button>
          </div>

          {/* Feedback message */}
          {msg && (
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.85rem',
              color: msg.error ? '#ef4444' : 'var(--green)',
              marginBottom: '1rem',
            }}>
              {msg.text}
            </div>
          )}

          {/* Trust badges */}
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            {['No spam, ever', 'Free to join', 'Hackathon invites'].map(label => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--green)' }}>✓</span> {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
