import { ArrowUpRight } from 'lucide-react';
import { site } from '../../data/site.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const pillars = [
  {
    title: 'Edge AI & Computer Vision',
    text: 'Exploring how visual data can be captured, preprocessed, and interpreted close to the source — from OpenCV pipelines to local vision-language inference experiments.',
  },
  {
    title: 'Embedded & IoT Systems',
    text: 'Building with microcontrollers, sensors, and Linux-based edge devices to connect the physical world to software services.',
  },
  {
    title: 'Software & Connected Applications',
    text: 'Turning device data into usable products through REST backends, mobile interfaces, and clear system integration.',
  },
];

const layers = ['Embedded hardware', 'Data capture', 'Image processing', 'AI inference', 'Communication', 'Backend', 'Mobile interface'];

export function About() {
  return (
    <section id="about" className="section-pad" aria-label="About me">
      <div className="container-shell">
        <SectionHeading
          kicker="About"
          title="Built around real systems, not just screens."
          description="I'm an Information Systems Engineering student in Sfax, Tunisia, focused on building intelligent systems that bridge the physical and digital worlds."
        />

        <div className="about-grid">
          <Reveal delay={0.05}>
            <div className="about-panel">
              <p className="about-quote">
                <span className="about-quote-mark">“</span>
                I like understanding how things work — from the hardware layer all the way to the interface.
                <span className="about-quote-mark">”</span>
              </p>
              <p>
                My interests sit at the intersection of <span style={{ color: '#E6EAEE' }}>Edge AI</span>, <span style={{ color: '#E6EAEE' }}>computer vision</span>, <span style={{ color: '#E6EAEE' }}>embedded systems</span>, <span style={{ color: '#E6EAEE' }}>IoT</span>, and <span style={{ color: '#E6EAEE' }}>software development</span>. I enjoy working on projects where a camera, a sensor, or a microcontroller is only the beginning — and the real value comes from how data moves, gets interpreted, and reaches a user.
              </p>
              <p>
                Through academic and personal projects, I've learned to work across multiple layers of a system. I'm currently looking for an internship or end-of-studies (PFE) opportunity where I can contribute to real engineering work and keep growing.
              </p>

              <div className="about-facts">
                <div className="about-fact">
                  <span className="about-fact-label">Location</span>
                  <span className="about-fact-value">{site.location}</span>
                </div>
                <div className="about-fact">
                  <span className="about-fact-label">Focus</span>
                  <span className="about-fact-value">{site.focusShort}</span>
                </div>
                <div className="about-fact">
                  <span className="about-fact-label">Education</span>
                  <span className="about-fact-value">ISIMG — IoT &amp; Embedded Systems</span>
                </div>
                <div className="about-fact">
                  <span className="about-fact-label">Email</span>
                  <span className="about-fact-value">
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <div className="about-pillars">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={0.08 + i * 0.06}>
                  <div className="about-pillar">
                    <span className="about-pillar-index">0{i + 1}</span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.28}>
              <div style={{ marginTop: 32, padding: '24px 0 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <p style={{ fontFamily: 'Sora, system-ui, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#7F8A96', marginBottom: 16 }}>
                  The layers I like to connect
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                  {layers.map((layer, i) => (
                    <span key={layer} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ padding: '7px 12px', fontSize: 13, color: '#D4DBE2', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 4 }}>
                        {layer}
                      </span>
                      {i < layers.length - 1 && (
                        <span aria-hidden="true" style={{ color: '#B9F06A', fontSize: 13 }}>→</span>
                      )}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 28 }}>
                  <a className="text-link" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    <span>View LinkedIn profile</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
