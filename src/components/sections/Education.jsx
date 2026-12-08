import { GraduationCap, Award, Languages as LanguagesIcon } from 'lucide-react';
import { education, certifications, languages } from '../../data/education.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';

export function Education() {
  return (
    <section id="education" className="section-pad" aria-label="Education, certifications and languages">
      <div className="container-shell">
        <SectionHeading
          kicker="Education & Credentials"
          title="Foundation and continuous learning."
          description="Academic training, certifications, and languages that support my engineering work."
        />

        <div className="edu-grid">
          <div>
            <Reveal>
              <div className="block-label">
                <GraduationCap size={16} aria-hidden="true" />
                <span>Education</span>
              </div>
            </Reveal>
            <div className="edu-list">
              {education.map((item, i) => (
                <Reveal key={item.degree} delay={i * 0.06}>
                  <article className="edu-card">
                    <div className="edu-period">{item.period}</div>
                    <h3 className="edu-degree">{item.degree}</h3>
                    {item.track ? <p className="edu-track">{item.track}</p> : null}
                    <p className="edu-school">{item.school}</p>
                    <p className="edu-location">{item.location}</p>
                    {item.note ? <p className="edu-note">{item.note}</p> : null}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <div className="block-label">
                <Award size={16} aria-hidden="true" />
                <span>Certifications &amp; Training</span>
              </div>
            </Reveal>
            <div className="cert-list">
              {certifications.map((cert, i) => (
                <Reveal key={cert.name} delay={i * 0.06}>
                  <article className="cert-card">
                    <div className="cert-top">
                      <h3 className="cert-name">{cert.name}</h3>
                      {cert.year ? <span className="cert-year">{cert.year}</span> : null}
                    </div>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-type">{cert.type}</p>
                    {cert.details ? (
                      <ul className="cert-details">
                        {cert.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <div className="block-label" style={{ marginTop: 32 }}>
                <LanguagesIcon size={16} aria-hidden="true" />
                <span>Languages</span>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="lang-card">
                {languages.map((lang) => (
                  <div key={lang.name} className="lang-row">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
