import { useScrollReveal } from '../hooks/useScrollReveal';

const pillars = [
  { emoji: '🚀', title: 'Launch Ideas',  desc: 'From concept to demo in 24-48 hours.',       color: 'var(--cyan)',   border: 'rgba(0,245,255,0.1)' },
  { emoji: '🤝', title: 'Collaborate',   desc: 'Build with peers across departments.',       color: 'var(--purple)', border: 'rgba(168,85,247,0.1)' },
  { emoji: '🏆', title: 'Win & Shine',   desc: 'Cash prizes, goodies & recognition.',        color: 'var(--green)',  border: 'rgba(0,255,136,0.1)' },
  { emoji: '📈', title: 'Grow Skills',   desc: 'Mentors, workshops & real feedback.',        color: 'var(--orange)', border: 'rgba(251,146,60,0.1)' },
];

const timeline = [
  { year: '2022 — FOUNDED',       color: 'var(--cyan)',   dotBg: 'var(--cyan)',   dotGlow: 'var(--cyan)',   title: 'Xnity Born 🎉',          desc: 'A small group of passionate students came together with a vision to make MU a hub of innovation.' },
  { year: '2023 — FIRST HACKATHON', color: 'var(--purple)', dotBg: 'var(--purple)', dotGlow: 'var(--purple)', title: 'HackXnity v1.0 🔥',       desc: 'Launched our flagship hackathon with 200+ participants, 40+ teams, and incredible projects.' },
  { year: '2024 — SCALING UP',    color: 'var(--green)',  dotBg: 'var(--green)',  dotGlow: 'var(--green)',  title: '5+ Events & Growing 🚀',  desc: 'Hosted multiple themed hackathons, workshops, and coding challenges across departments.' },
  { year: '2025 — NOW',           color: 'var(--orange)', dotBg: '#fb923c',        dotGlow: '#fb923c',       title: 'Bigger than Ever 💥',      desc: '500+ students touched. Xnity is now the go-to tech community at Marwadi University.' },
];

export default function About() {
  const leftRef  = useScrollReveal();
  const rightRef = useScrollReveal();

  return (
    <section id="about" style={{ padding: '6rem 0', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>

          {/* Left */}
          <div className="reveal-left" ref={leftRef}>
            <div className="section-tag" style={{ marginBottom: '1rem' }}>Who We Are</div>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem' }}>
              More Than Just a<br />
              <span style={{ color: 'var(--cyan)' }}>Community.</span>
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.5rem' }}>
              Xnity is a student-led tech community at{' '}
              <strong style={{ color: 'var(--text)' }}>Marwadi University, Rajkot</strong> dedicated to fostering
              innovation, collaboration, and technical excellence. We organize hackathons, workshops, and coding
              events to give students a real-world platform.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2rem' }}>
              Our mission is simple —{' '}
              <span style={{ color: 'var(--cyan)' }}>bridge the gap between classroom learning and industry-ready skills</span>{' '}
              by building a space where ideas come to life.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {pillars.map(p => (
                <div key={p.title} style={{
                  background: 'var(--surface2)', border: `1px solid ${p.border}`,
                  padding: '1.2rem', borderLeft: `3px solid ${p.color}`,
                }}>
                  <a href='http://127.0.0.1:5000/' style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>{p.emoji}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.3rem' }}>{p.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{p.desc}</div>
                </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Timeline */}
          <div className="reveal-right" ref={rightRef}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.75rem', letterSpacing: '0.15em', color: 'var(--muted)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
              Our Journey
            </div>

            {timeline.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '1.2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="timeline-dot" style={{ background: item.dotBg, boxShadow: `0 0 10px ${item.dotGlow}` }} />
                  {i < timeline.length - 1 && (
                    <div style={{ width: 1, flex: 1, minHeight: 50, background: `rgba(${item.dotBg === 'var(--cyan)' ? '0,245,255' : item.dotBg === 'var(--purple)' ? '168,85,247' : item.dotBg === 'var(--green)' ? '0,255,136' : '251,146,60'},0.15)` }} />
                  )}
                </div>
                <div style={{ paddingBottom: i < timeline.length - 1 ? '2rem' : '1rem' }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', color: item.color, marginBottom: '0.3rem' }}>
                    {item.year}
                  </div>
                  <div style={{ fontWeight: 700, marginBottom: '0.3rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
