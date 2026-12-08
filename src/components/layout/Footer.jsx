import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { site } from '../../data/site.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: '#080A0E', padding: '40px 0', position: 'relative' }}>
      <div className="container-shell" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <p className="font-display" style={{ fontSize: 16, fontWeight: 700, color: '#F3F5F7', letterSpacing: '-0.01em' }}>
            Naceur Zidi<span style={{ color: '#B9F06A' }}>.</span>
          </p>
          <p style={{ fontSize: 13, color: '#7B8591' }}>
            © {year} Naceur Zidi. Built with care in Sfax, Tunisia.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <Github size={18} />
          </a>
          <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <Linkedin size={18} />
          </a>
          <a className="icon-btn" href={`mailto:${site.email}`} aria-label="Send email">
            <Mail size={18} />
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ marginLeft: 8 }}
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
