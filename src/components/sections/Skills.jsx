import { Brain, Cpu, Code2, Server, Smartphone, Database, Network, Wrench, Shield } from 'lucide-react';
import { skillGroups } from '../../data/skills.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const icons = {
  'AI & Computer Vision': Brain,
  'Edge AI & Embedded Computing': Cpu,
  'Programming Languages': Code2,
  'Backend & APIs': Server,
  'Mobile Development': Smartphone,
  'Databases': Database,
  'Networking & Protocols': Network,
  'Development Tools': Wrench,
  'Cybersecurity': Shield,
};

export function Skills() {
  return (
    <section id="skills" className="section-pad" aria-label="Technical skills" style={{ background: '#0D1015' }}>
      <div className="container-shell">
        <SectionHeading
          kicker="Skills"
          title="A toolkit built across layers."
          description="Technologies I use to move from hardware and data capture to applications people can actually use."
        />

        <div className="skills-grid">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.title] || Code2;
            return (
              <Reveal key={group.title} delay={i * 0.04}>
                <article className="skill-card">
                  <div className="skill-card-top">
                    <div className="skill-icon">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="skill-title">{group.title}</h3>
                      <p className="skill-desc">{group.description}</p>
                    </div>
                  </div>
                  <ul className="skill-list" aria-label={`${group.title} skills`}>
                    {group.items.map((item) => (
                      <li key={item} className="skill-tag">{item}</li>
                    ))}
                  </ul>
                  {group.note ? <p className="skill-note">{group.note}</p> : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
