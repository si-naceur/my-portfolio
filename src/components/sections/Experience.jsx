import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../../data/experience.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';

export function Experience() {
  return (
    <section id="experience" className="section-pad" aria-label="Experience and leadership" style={{ background: '#0D1015' }}>
      <div className="container-shell">
        <SectionHeading
          kicker="Experience"
          title="Leadership, work, and engagement."
          description="Roles and experiences that shaped how I work in teams, communicate, and take responsibility."
        />

        <div className="timeline">
          {experiences.map((item, i) => (
            <Reveal key={`${item.role}-${item.organization}`} delay={i * 0.05}>
              <article className="timeline-item">
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-dot" />
                  {i < experiences.length - 1 ? <span className="timeline-line" /> : null}
                </div>
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span className="timeline-type">{item.type}</span>
                    <span className="timeline-period">
                      <Calendar size={13} aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>
                  <h3 className="timeline-role">{item.role}</h3>
                  <p className="timeline-org">
                    <Briefcase size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                    <span>{item.organization}</span>
                  </p>
                  <p className="timeline-desc">{item.description}</p>
                  <ul className="timeline-bullets">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
