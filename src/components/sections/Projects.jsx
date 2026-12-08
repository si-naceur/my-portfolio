import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { projects } from '../../data/projects.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';

function ProjectPlaceholder({ title }) {
  return (
    <div className="project-placeholder" aria-hidden="true">
      <div className="project-placeholder-inner">
        <div className="project-placeholder-icon">
          <Layers size={28} />
        </div>
        <div className="project-placeholder-lines">
          <span />
          <span />
          <span />
        </div>
        <p className="project-placeholder-name">{title}</p>
      </div>
    </div>
  );
}

function TechList({ items, limit = 5 }) {
  const shown = items.slice(0, limit);
  const rest = items.length - shown.length;
  return (
    <div className="project-techs" aria-label="Technologies">
      {shown.map((t) => (
        <span key={t} className="pill">{t}</span>
      ))}
      {rest > 0 ? <span className="pill">+{rest}</span> : null}
    </div>
  );
}

function FeaturedProject({ project }) {
  return (
    <Reveal>
      <article className="featured-project">
        <Link to={`/projects/${project.slug}`} className="featured-project-media" aria-label={`Open ${project.title} case study`}>
          <img
            src="/images/projects/pfa-dialyse/ecran_machine.jpeg"
            alt="Dialysis machine display captured for the PFA-Dialyse prototype"
            loading="lazy"
          />
          <div className="featured-project-media-overlay" />
          <div className="featured-project-media-badge">
            <span className="pill pill-accent">{project.category}</span>
          </div>
        </Link>

        <div className="featured-project-body">
          <div className="featured-project-top">
            <p className="project-index">Featured Project</p>
            <h3 className="featured-project-title">{project.title}</h3>
            <p className="featured-project-sub">{project.subtitle}</p>
          </div>

          <p className="featured-project-summary">{project.summary}</p>

          <div className="featured-arch">
            <p className="featured-arch-label">System flow</p>
            <div className="featured-arch-flow">
              {project.architecture.map((step, i) => (
                <span key={step} className="featured-arch-step">
                  <span className="featured-arch-step-text">{step}</span>
                  {i < project.architecture.length - 1 && <span className="featured-arch-arrow" aria-hidden="true">→</span>}
                </span>
              ))}
            </div>
          </div>

          <TechList items={project.technologies} limit={8} />

          <div className="project-actions">
            <Link to={`/projects/${project.slug}`} className="btn-primary">
              <span>View case study</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {project.links.github ? (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Github size={16} aria-hidden="true" />
                <span>Source</span>
              </a>
            ) : null}
          </div>

          <p className="project-note">{project.note}</p>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <Link to={`/projects/${project.slug}`} className="project-card" aria-label={`Open ${project.title} details`}>
        <div className="project-image-wrap">
          {project.image ? (
            <img src={project.image} alt={`${project.title} visual`} loading="lazy" />
          ) : (
            <ProjectPlaceholder title={project.title} />
          )}
          <div className="project-image-overlay" />
          <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}>
            <span className="pill" style={{ background: 'rgba(10,12,16,0.72)', backdropFilter: 'blur(6px)' }}>{project.category}</span>
          </div>
        </div>
        <div className="project-card-body">
          <div className="project-card-top">
            <p className="project-card-sub">{project.subtitle}</p>
            <h3 className="project-card-title">{project.title}</h3>
          </div>
          <p className="project-card-summary">{project.summary}</p>
          <TechList items={project.technologies} limit={4} />
          <div className="project-card-footer">
            <span className="text-link" style={{ fontSize: 13 }}>
              <span>View details</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </span>
            <span className="project-year">{project.year}</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-pad" aria-label="Projects">
      <div className="container-shell">
        <SectionHeading
          kicker="Projects"
          title="Selected work & prototypes."
          description="A collection of academic, personal, and team projects — built to learn by making real systems work."
        />

        <div style={{ marginTop: 48 }}>
          {featured ? <FeaturedProject project={featured} /> : null}
        </div>

        <div className="projects-grid">
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
