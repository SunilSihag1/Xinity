import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const faqs = [
  {
    q: 'Who can join Xnity Community?',
    a: 'Any student enrolled at Marwadi University can join Xnity! We welcome students from all branches and years — CSE, IT, ME, EE, Civil, MBA — everyone is welcome. No prior coding experience needed to participate in many of our events.',
  },
  {
    q: 'Do I need a team to participate in hackathons?',
    a: 'Most hackathons allow teams of 2-4 members. If you don\'t have a team, don\'t worry — we often have team formation events before hackathons so you can find like-minded people to build with!',
  },
  {
    q: 'Are the hackathons free to participate in?',
    a: 'Yes! All Xnity hackathons are completely free for Marwadi University students. We believe cost should never be a barrier to innovation. All you need to bring is your laptop, ideas, and energy!',
  },
  {
    q: 'What kind of prizes are given?',
    a: 'Winners receive cash prizes, certificates, goodies, and sometimes opportunities for internships or mentorship from industry partners. Top projects from select hackathons have also been presented to university leadership and potential investors.',
  },
  {
    q: 'Can I become a core team member?',
    a: 'Absolutely! We open recruitment for core team roles every semester. Look out for announcements on our Instagram and LinkedIn pages. We look for passionate individuals in areas like development, design, marketing, event management, and more.',
  },
  {
    q: 'How are projects judged at hackathons?',
    a: 'Projects are judged on criteria including innovation, technical complexity, real-world impact, presentation quality, and working demo. We bring in faculty mentors and sometimes industry professionals as judges to ensure fair and informed evaluation.',
  },
  {
    q: 'How do I stay updated about upcoming events?',
    a: 'Follow us on Instagram @xnity_mu and LinkedIn. You can also join our WhatsApp community by reaching out through the contact section below. Signing up above also ensures you get email notifications for upcoming hackathons.',
  },
];

function FaqItem({ faq, delay }) {
  const [open, setOpen] = useState(false);
  const ref = useScrollReveal();

  return (
     // 👇 Reveal sirf is wrapper pe — re-render se affect nahi hoga
    <div className="reveal" ref={ref} style={{ animationDelay: delay }}>
      {/* 👇 Open/close sirf is inner div pe — reveal se alag */}
      <div className={`faq-item ${open ? 'open' : ''}`}>
        <div className="faq-question" onClick={() => setOpen(!open)}>
          <span>{faq.q}</span>
          <div className="faq-icon">{open ? '−' : '+'}</div>
        </div>
        <div className="faq-answer">{faq.a}</div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const titleRef = useScrollReveal();

  return (
    <section id="faq" style={{ padding: '6rem 0', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 768, margin: '0 auto', padding: '0 1.5rem' }}>

        <div className="reveal" ref={titleRef} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center', marginBottom: '1rem' }}>Got Questions?</div>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Frequently Asked <span style={{ color: 'var(--cyan)' }}>Questions</span>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} delay={`${0.1 + i * 0.05}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}
