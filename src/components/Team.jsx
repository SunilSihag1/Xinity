import { useScrollReveal } from '../hooks/useScrollReveal';

const leaders = [
  {
    emoji: '👑', name: 'Arjun Mehta',   role: 'COMMUNITY LEAD',         roleColor: 'var(--cyan)',
    bio: 'Visionary behind Xnity. CS final year. Loves DSA, system design, and cold brew coffee.',
    tags: [{ label: 'Leadership', cls: 'badge-cyan' }, { label: 'DSA', cls: 'badge-purple' }],
    ringColor: 'rgba(0,245,255,0.4)',
  },
  {
    emoji: '⚡', name: 'Priya Sharma',  role: 'CO-FOUNDER & TECH LEAD',  roleColor: 'var(--purple)',
    bio: 'Full-stack developer, hackathon veteran, and the reason our website doesn\'t break.',
    tags: [{ label: 'Full Stack', cls: 'badge-purple' }, { label: 'React', cls: 'badge-green' }],
    ringColor: 'rgba(168,85,247,0.4)',
  },
  {
    emoji: '🎯', name: 'Karan Patel',   role: 'HEAD OF EVENTS',          roleColor: 'var(--green)',
    bio: 'Logistics wizard. Has successfully organized 4 hackathons without losing his mind. Yet.',
    tags: [{ label: 'Management', cls: 'badge-green' }, { label: 'Operations', cls: 'badge-cyan' }],
    ringColor: 'rgba(0,255,136,0.4)',
  },
];

const coreTeam = [
  { emoji: '🎨', name: 'Sneha Rao',     role: 'UI/UX LEAD',       roleColor: '#fb923c',       ringColor: 'rgba(251,146,60,0.3)',  bio: 'Designs experiences that wow.' },
  { emoji: '🔐', name: 'Raj Gupta',     role: 'SECURITY LEAD',    roleColor: 'var(--cyan)',   ringColor: 'rgba(0,245,255,0.3)',   bio: 'CTF champ & cyber defender.' },
  { emoji: '📱', name: 'Ananya Singh',  role: 'MOBILE DEV LEAD',  roleColor: 'var(--purple)', ringColor: 'rgba(168,85,247,0.3)', bio: 'Flutter & React Native ninja.' },
  { emoji: '📊', name: 'Dev Shah',      role: 'ML/AI LEAD',       roleColor: 'var(--green)',  ringColor: 'rgba(0,255,136,0.3)',  bio: 'Neural nets & data pipelines.' },
];

function LeaderCard({ member, delay }) {
  const ref = useScrollReveal();
  return (
    <div className="team-card reveal" ref={ref} style={{ animationDelay: delay }}>
      <div className="avatar-ring" style={{ borderColor: member.ringColor }}>
        {member.emoji}
      </div>
      <h3 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.2rem' }}>{member.name}</h3>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', color: member.roleColor, letterSpacing: '0.1em', marginBottom: '0.8rem' }}>
        {member.role}
      </div>
      <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '1rem' }}>{member.bio}</p>
      <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {member.tags.map(t => <span key={t.label} className={`badge ${t.cls}`}>{t.label}</span>)}
      </div>
    </div>
  );
}

function CoreCard({ member, delay }) {
  const ref = useScrollReveal();
  return (
    <div className="team-card reveal" ref={ref} style={{ animationDelay: delay }}>
      <div className="avatar-ring" style={{ width: 60, height: 60, fontSize: '1.5rem', borderColor: member.ringColor }}>
        {member.emoji}
      </div>
      <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.15rem' }}>{member.name}</h3>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: member.roleColor, marginBottom: '0.5rem' }}>
        {member.role}
      </div>
      <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{member.bio}</p>
    </div>
  );
}

export default function Team() {
  const titleRef = useScrollReveal();

  return (
    <section id="team" style={{ padding: '6rem 0', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>

        <div className="reveal" ref={titleRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center', marginBottom: '1rem' }}>The People</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Meet the <span style={{ color: 'var(--purple)' }}>Dream Team</span>
          </h2>
          <p style={{ color: 'var(--muted)', marginTop: '1rem', fontSize: '0.95rem' }}>
            The minds behind every successful hackathon at Marwadi University.
          </p>
        </div>

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--cyan)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '2rem' }}>
          — Core Leadership —
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {leaders.map((m, i) => <LeaderCard key={m.name} member={m} delay={`${i * 0.1}s`} />)}
        </div>

        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.72rem', letterSpacing: '0.2em', color: 'var(--muted)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '2rem' }}>
          — Core Team —
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {coreTeam.map((m, i) => <CoreCard key={m.name} member={m} delay={`${0.3 + i * 0.1}s`} />)}
        </div>
      </div>
    </section>
  );
}
