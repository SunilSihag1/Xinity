import { useScrollReveal } from '../hooks/useScrollReveal';

const hackathons = [
  {
    badge: 'Completed', badgeClass: 'badge-cyan', date: 'Feb 2023', accent: 'cyan-accent',
    emoji: '⚡', name: 'HackXnity v1.0', nameColor: 'var(--cyan)',
    desc: 'The inaugural hackathon that started it all. Theme: Smart Campus Solutions. 24-hour sprint with 40+ teams competing.',
    progress: 85, progressColor: 'var(--cyan)', participants: '200+', winners: 10,
  },
  {
    badge: 'Completed', badgeClass: 'badge-purple', date: 'Aug 2023', accent: 'purple-accent',
    emoji: '🤖', name: 'AIThon 2023', nameColor: 'var(--purple)',
    desc: 'AI & ML focused hackathon. Theme: AI for Social Good. Students built intelligent solutions to real community problems.',
    progress: 78, progressColor: 'var(--purple)', participants: '150+', winners: 8,
  },
  {
    badge: 'Completed', badgeClass: 'badge-green', date: 'Jan 2024', accent: 'green-accent',
    emoji: '🌱', name: 'GreenHack 2024', nameColor: 'var(--green)',
    desc: 'Sustainability & ClimaTech hackathon. Theme: Tech for Planet. 48 hours of building eco-friendly solutions.',
    progress: 92, progressColor: 'var(--green)', participants: '250+', winners: 12,
  },
  {
    badge: 'Completed', badgeClass: 'badge-cyan', date: 'Jun 2024', accent: 'cyan-accent',
    emoji: '🌐', name: 'WebWave 2024', nameColor: 'var(--cyan)',
    desc: 'Full-stack web development hackathon. Theme: Next-Gen Web Apps. HTML to deployment in 36 hours.',
    progress: 88, progressColor: 'var(--cyan)', participants: '180+', winners: 9,
  },
  {
    badge: 'Completed', badgeClass: 'badge-purple', date: 'Nov 2024', accent: 'purple-accent',
    emoji: '🔐', name: 'CyberXnity 2024', nameColor: 'var(--purple)',
    desc: 'Cybersecurity & Capture The Flag challenge. Theme: Hack the Hackers. Intense CTF battles and security projects.',
    progress: 75, progressColor: 'var(--purple)', participants: '130+', winners: 6,
  },
];

function HackCard({ h, delay }) {
  const ref = useScrollReveal();
  return (
    <div className={`hack-card ${h.accent} reveal`} ref={ref} style={{ animationDelay: delay }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
        <span className={`badge ${h.badgeClass}`}>{h.badge}</span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', color: 'var(--muted)' }}>{h.date}</span>
      </div>
      <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>{h.emoji}</div>
      <h3 style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '1.3rem', marginBottom: '0.6rem', color: h.nameColor }}>{h.name}</h3>
      <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.2rem' }}>{h.desc}</p>
      <div className="progress-bar" style={{ marginBottom: '0.4rem' }}>
        <div className="progress-fill" data-width={h.progress} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.68rem', color: 'var(--muted)' }}>
        <span>Participation Rate</span>
        <span style={{ color: h.progressColor }}>{h.progress}%</span>
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.2rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
        <span>👥 {h.participants} Participants</span>
        <span>🏆 {h.winners} Winners</span>
      </div>
    </div>
  );
}

function UpcomingCard() {
  const ref = useScrollReveal();
  return (
    <div className="hack-card reveal" ref={ref}
      style={{ animationDelay: '0.6s', borderColor: 'rgba(251,146,60,0.2)', background: 'linear-gradient(135deg,rgba(251,146,60,0.04),var(--surface))' }}>
      <div style={{ position: 'absolute', top: '1.2rem', right: '1.2rem' }}>
        <span className="badge badge-orange">● Upcoming</span>
      </div>
      <div style={{ paddingTop: '1rem' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>🚀</div>
        <h3 style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '1.3rem', marginBottom: '0.6rem', color: '#fb923c' }}>HackXnity v3.0</h3>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
          Our biggest hackathon yet! Theme: <em>Build for Bharat</em>. 48-hour mega event with mentors, prizes, and industry judges.
        </p>
        <a href="#join" className="btn-primary"
          style={{ borderColor: '#fb923c', color: '#fb923c', fontSize: '0.72rem', padding: '0.6rem 1.5rem' }}
          onClick={e => { e.preventDefault(); document.querySelector('#join')?.scrollIntoView({ behavior: 'smooth' }); }}>
          Register Now →
        </a>
      </div>
    </div>
  );
}

export default function Hackathons() {
  const titleRef = useScrollReveal();

  return (
    <section id="hackathons" style={{ padding: '6rem 0', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>

        <div className="reveal" ref={titleRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center', marginBottom: '1rem' }}>Past Events</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Hackathons We've <span style={{ color: 'var(--cyan)' }}>Hosted</span>
          </h2>
          <p style={{ color: 'var(--muted)', marginTop: '1rem', maxWidth: 500, marginLeft: 'auto', marginRight: 'auto', fontSize: '0.95rem' }}>
            Every hackathon is a story of sleepless nights, bold ideas, and breakthroughs.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {hackathons.map((h, i) => (
            <HackCard key={h.name} h={h} delay={`${0.1 + i * 0.1}s`} />
          ))}
          <UpcomingCard />
        </div>
      </div>
    </section>
  );
}
