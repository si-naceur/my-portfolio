import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github, AlertTriangle, Layers, CheckCircle2 } from 'lucide-react';
import { getProjectBySlug, projects } from '../data/projects.js';
import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import NotFoundPage from './NotFoundPage.jsx';

function MetaRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="project-meta-row">
      <span className="project-meta-label">{label}</span>
      <span className="project-meta-value">{value}</span>
    </div>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Naceur Zidi`;
    }
    return () => {
      document.title = 'Naceur Zidi | Edge AI, Computer Vision & Embedded Software';
    };
  }, [project]);

  if (!project) {
    return <NotFoundPage message="This project page could not be found." />;
  }

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main id="main-content" className="project-page">
        <section className="project-hero">
          <div className="project-hero-bg" aria-hidden="true">
            <div className="project-hero-glow" />
          </div>
          <div className="container-shell">
            <Reveal>
              <Link to="/#projects" className="back-link">
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Back to projects</span>
              </Link>
            </Reveal>

            <div className="project-hero-grid">
              <div className="project-hero-main">
                <Reveal delay={0.04}>
                  <p className="section-kicker"><span>{project.category}</span></p>
                </Reveal>
                <Reveal delay={0.08}>
                  <h1 className="project-hero-title">{project.title}</h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="project-hero-sub">{project.subtitle}</p>
                </Reveal>
                <Reveal delay={0.16}>
                  <p className="project-hero-summary">{project.description}</p>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="project-hero-actions">
                    {project.links.github ? (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        <Github size={16} aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    ) : null}
                    {project.links.demo ? (
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn-outline">
                        <span>Live demo</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.14} className="project-hero-aside">
                <div className="project-meta-card">
                  <MetaRow label="Type" value={project.category} />
                  <MetaRow label="Status" value={project.status} />
                  <MetaRow label="Period" value={project.year} />
                  <div className="project-meta-row">
                    <span className="project-meta-label">Stack</span>
                    <span className="project-meta-value">{project.technologies.length} technologies</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {project.note ? (
          <div className="container-shell" style={{ marginTop: 28 }}>
            <Reveal>
              <div className="project-disclaimer" role="note">
                <AlertTriangle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                <p>{project.note}</p>
              </div>
            </Reveal>
          </div>
        ) : null}

        <section className="section-pad" style={{ paddingTop: 56 }}>
          <div className="container-shell project-content-grid">
            <div className="project-main">
              <Reveal>
                <div className="content-block">
                  <p className="content-label">Overview</p>
                  <h2 className="content-title">What this project is about</h2>
                  <p className="content-text">{project.summary}</p>
                  {project.problem ? <p className="content-text" style={{ marginTop: 16 }}>{project.problem}</p> : null}
                </div>
              </Reveal>

              {project.architecture && project.architecture.length > 0 ? (
                <Reveal delay={0.05}>
                  <div className="content-block">
                    <p className="content-label">Architecture</p>
                    <h2 className="content-title">System flow</h2>
                    <div className="arch-flow">
                      {project.architecture.map((step, i) => (
                        <div key={step} className="arch-step">
                          <span className="arch-step-num">{String(i + 1).padStart(2, '0')}</span>
                          <span className="arch-step-name">{step}</span>
                          {i < project.architecture.length - 1 && <span className="arch-step-arrow" aria-hidden="true">→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ) : null}

              {project.highlights && project.highlights.length > 0 ? (
                <Reveal delay={0.05}>
                  <div className="content-block">
                    <p className="content-label">Implementation</p>
                    <h2 className="content-title">What I worked on</h2>
                    <ul className="check-list">
                      {project.highlights.map((h) => (
                        <li key={h}>
                          <CheckCircle2 size={16} aria-hidden="true" className="check-icon" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}

              {project.parameters && project.parameters.length > 0 ? (
                <Reveal delay={0.05}>
                  <div className="content-block">
                    <p className="content-label">Targeted parameters</p>
                    <h2 className="content-title">Values handled by the prototype</h2>
                    <div className="param-list">
                      {project.parameters.map((p) => (
                        <span key={p} className="pill">{p}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ) : null}

              {project.challenges && project.challenges.length > 0 ? (
                <Reveal delay={0.05}>
                  <div className="content-block">
                    <p className="content-label">Challenges & limitations</p>
                    <h2 className="content-title">What was hard, and what remains limited</h2>
                    <div className="split-blocks">
                      <div>
                        <h3 className="sub-block-title">Challenges</h3>
                        <ul className="bullet-list">
                          {project.challenges.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      {project.limitations && project.limitations.length > 0 ? (
                        <div>
                          <h3 className="sub-block-title">Limitations</h3>
                          <ul className="bullet-list">
                            {project.limitations.map((l) => (
                              <li key={l}>{l}</li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </Reveal>
              ) : null}

              {project.business ? (
                <Reveal delay={0.05}>
                  <div className="content-block">
                    <p className="content-label">Documented estimates</p>
                    <h2 className="content-title">Cost & pricing</h2>
                    <div className="business-cards">
                      <div className="business-card">
                        <span className="business-label">Estimated cost</span>
                        <span className="business-value">{project.business.cost}</span>
                      </div>
                      <div className="business-card">
                        <span className="business-label">Target selling price</span>
                        <span className="business-value">{project.business.price}</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ) : null}

              {project.gallery && project.gallery.length > 0 ? (
                <Reveal delay={0.05}>
                  <div className="content-block">
                    <p className="content-label">Gallery</p>
                    <h2 className="content-title">Project visuals</h2>
                    <div className="gallery-grid">
                      {project.gallery.map((img) => (
                        <figure key={img.src} className="gallery-item">
                          <div className="gallery-media">
                            <img src={img.src} alt={img.alt} loading="lazy" />
                          </div>
                          <figcaption className="gallery-caption">{img.caption}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ) : null}
            </div>

            <aside className="project-aside">
              <Reveal delay={0.1}>
                <div className="aside-card">
                  <p className="content-label">Technologies</p>
                  <div className="aside-techs">
                    {project.technologies.map((t) => (
                      <span key={t} className="pill">{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="aside-card">
                  <p className="content-label">Links</p>
                  <div className="aside-links">
                    {project.links.github ? (
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="aside-link">
                        <Github size={16} aria-hidden="true" />
                        <span>GitHub repository</span>
                        <ArrowUpRight size={14} aria-hidden="true" style={{ marginLeft: 'auto' }} />
                      </a>
                    ) : (
                      <p style={{ fontSize: 14, color: '#8E98A4', lineHeight: 1.7 }}>No public repository link for this project.</p>
                    )}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="aside-card">
                  <p className="content-label">Next project</p>
                  <Link to={`/projects/${next.slug}`} className="next-project-link">
                    <span className="next-project-name">{next.title}</span>
                    <span className="next-project-arrow">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </Reveal>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
