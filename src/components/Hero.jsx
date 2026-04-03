import { useEffect, useRef } from 'react';
import { useCounter } from '../hooks/useScrollReveal';

/* ── Typewriter hook ── */
function useTypewriter(words) {
  const elRef = useRef(null);
  useEffect(() => {
    let wIdx = 0, cIdx = 0, deleting = false;
    let timer;
    function type() {
      const word = words[wIdx];
      if (!deleting) {
        elRef.current && (elRef.current.textContent = word.substring(0, cIdx + 1));
        cIdx++;
        if (cIdx === word.length) { deleting = true; timer = setTimeout(type, 1800); return; }
      } else {
        elRef.current && (elRef.current.textContent = word.substring(0, cIdx - 1));
        cIdx--;
        if (cIdx === 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
      }
      timer = setTimeout(type, deleting ? 60 : 95);
    }
    timer = setTimeout(type, 800);
    return () => clearTimeout(timer);
  }, []); // eslint-disable-line
  return elRef;
}

/* ── Stat Item ── */
function StatItem({ target, label, color, suffix = '+' }) {
  const ref = useCounter(target, suffix);
  return (
    <div className="stat-card">
      <div ref={ref}
        style={{ fontFamily: "'Space Mono', monospace", fontSize: '2.2rem', fontWeight: 700, color, position: 'relative', zIndex: 1 }}>
        0
      </div>
      <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: '0.3rem', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em', position: 'relative', zIndex: 1 }}>
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const typeRef = useTypewriter(['join community', 'build something', 'hack the planet', 'win prizes', 'learn & grow']);

  return (
    <section
      className="grid-bg"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,245,255,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(168,85,247,0.08) 0%, transparent 50%), var(--bg)',
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        paddingTop: '5rem', position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Decorative hexagons */}
      <div className="hex" style={{ top: '15%', right: '8%',  width: 80, height: 80, animationDelay: '0s' }} />
      <div className="hex" style={{ top: '60%', right: '18%', width: 45, height: 45, animationDelay: '2s', opacity: 0.4 }} />
      <div className="hex" style={{ top: '30%', left: '4%',   width: 55, height: 55, animationDelay: '1s', opacity: 0.3 }} />
      <div className="hex" style={{ bottom:'20%',left: '10%', width: 35, height: 35, animationDelay: '3s', opacity: 0.2 }} />

      {/* Glow orbs */}
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, background: 'radial-gradient(circle,rgba(0,245,255,0.05) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: 0, width: 400, height: 400, background: 'radial-gradient(circle,rgba(168,85,247,0.06) 0%,transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>

          {/* Left copy */}
          <div>
            <div className="section-tag animate-slide-up delay-100" style={{ marginBottom: '1.25rem' }}>
              Marwadi University &nbsp;•&nbsp; Est. 2022
            </div>

            <h1 className="section-title animate-slide-up delay-200"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', marginBottom: '1.5rem' }}>
              Build.<br />
              <span style={{ color: 'var(--cyan)' }} className="glow-cyan">Hack.</span><br />
              <span style={{ color: 'var(--purple)' }} className="glow-purple">Innovate.</span>
            </h1>

            <p className="animate-slide-up delay-300"
              style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 480, marginBottom: '2rem' }}>
              Xnity Community is Marwadi University's premier tech collective — where students break limits, build the future, and compete on the biggest stages.
            </p>

            {/* Terminal */}
            <div className="animate-slide-up delay-400"
              style={{ background: 'var(--surface)', border: '1px solid rgba(0,245,255,0.15)', padding: '1rem 1.4rem', maxWidth: 420, marginBottom: '2.5rem' }}>
              <span style={{ color: 'var(--green)',  fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }}>$</span>
              <span style={{ color: 'var(--muted)',  fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }}> xnity --</span>
              <span ref={typeRef} style={{ color: 'var(--cyan)', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.82rem' }} />
              <span className="cursor" style={{ color: 'var(--cyan)', fontFamily: "'JetBrains Mono', monospace" }}>|</span>
            </div>

            <div className="animate-slide-up delay-500" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="#join"       className="btn-primary"   onClick={e => { e.preventDefault(); document.querySelector('#join')?.scrollIntoView({ behavior:'smooth' }); }}>Join the Community</a>
              <a href="#hackathons" className="btn-secondary" onClick={e => { e.preventDefault(); document.querySelector('#hackathons')?.scrollIntoView({ behavior:'smooth' }); }}>View Hackathons</a>
            </div>
          </div>

          {/* Right — Animated logo */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="animate-float" style={{ position: 'relative', width: 380, height: 380 }}>
              <div style={{ position: 'absolute', inset: 0,    border: '1px dashed rgba(0,245,255,0.15)',  borderRadius: '50%' }} className="animate-rotate-slow" />
              <div style={{ position: 'absolute', inset: 30,   border: '1px dashed rgba(168,85,247,0.2)', borderRadius: '50%' }} className="animate-rotate-rev" />
              <div style={{
                position: 'absolute', inset: 60,
                background: 'radial-gradient(135deg,rgba(0,245,255,0.08),rgba(168,85,247,0.08))',
                border: '1.5px solid rgba(0,245,255,0.25)', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backdropFilter: 'blur(10px)',
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '4rem', fontWeight: 700, color: 'var(--cyan)', textShadow: '0 0 30px var(--cyan), 0 0 60px rgba(0,245,255,0.5)' }}>X</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', letterSpacing: '0.2em', color: 'var(--muted)', marginTop: '0.3rem' }}>NITY</div>
                </div>
              </div>
              {/* Ring dots */}
              {[
                { style: { top: 20, left: '50%', transform: 'translateX(-50%)' }, color: 'var(--cyan)' },
                { style: { bottom: 20, left: '50%', transform: 'translateX(-50%)' }, color: 'var(--purple)' },
                { style: { left: 20, top: '50%', transform: 'translateY(-50%)' }, color: 'var(--green)' },
                { style: { right: 20, top: '50%', transform: 'translateY(-50%)' }, color: 'var(--cyan)' },
              ].map((dot, i) => (
                <div key={i} style={{
                  position: 'absolute', ...dot.style,
                  width: 8, height: 8, background: dot.color,
                  borderRadius: '50%', boxShadow: `0 0 10px ${dot.color}`,
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="animate-slide-up delay-700"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginTop: '4rem' }}>
          <StatItem target={6}   label="Hackathons Hosted" color="var(--cyan)"   suffix="" />
          <StatItem target={500} label="Students Reached"  color="var(--purple)" />
          <StatItem target={120} label="Projects Built"    color="var(--green)"  />
          <StatItem target={30}  label="Active Members"    color="var(--orange)" suffix="" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', opacity: 0.4 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--muted)' }}>SCROLL</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--cyan), transparent)' }} />
      </div>
    </section>
  );
}
