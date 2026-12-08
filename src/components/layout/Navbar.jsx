import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navItems, site } from '../../data/site.js';
import { useActiveSection } from '../../hooks/useActiveSection.js';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(isHome ? navItems.map((n) => n.id) : [], 140);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const goTo = (id) => {
    setOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        window.history.pushState(null, '', `#${id}`);
      }
      return;
    }
    navigate(`/#${id}`);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled || open ? 'rgba(10, 12, 16, 0.88)' : 'transparent',
        backdropFilter: scrolled || open ? 'blur(14px)' : 'none',
        borderBottom: scrolled || open ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="container-shell" style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <Link
          to="/"
          className="font-display"
          aria-label="Naceur Zidi home"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em', color: '#F3F5F7', zIndex: 2 }}
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.pushState(null, '', '/');
            }
          }}
        >
          <span style={{ width: 10, height: 10, background: '#B9F06A', borderRadius: 2, display: 'inline-block', flexShrink: 0 }} />
          <span>Naceur<span style={{ color: '#B9F06A' }}>.</span></span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex" style={{ alignItems: 'center', gap: 28 }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${active === item.id ? 'active' : ''}`}
              onClick={() => goTo(item.id)}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex" style={{ alignItems: 'center', gap: 16 }}>
          <a className="btn-outline" href={site.cvPath} target="_blank" rel="noopener noreferrer" style={{ padding: '10px 18px', fontSize: 13 }}>
            <span>Resume</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="md:hidden icon-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="mobile-nav"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          style={{ zIndex: 2, position: 'relative' }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className="md:hidden"
        style={{
          display: open ? 'block' : 'none',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(10, 12, 16, 0.96)',
          backdropFilter: 'blur(14px)',
        }}
      >
        <nav aria-label="Mobile" className="container-shell" style={{ padding: '20px 0 28px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(item.id)}
              style={{
                textAlign: 'left',
                padding: '14px 0',
                fontSize: 15,
                color: active === item.id ? '#F3F5F7' : '#A6AFB8',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                fontFamily: 'Sora, system-ui, sans-serif',
              }}
            >
              {item.label}
            </button>
          ))}
          <a
            href={site.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ marginTop: 18, justifyContent: 'center' }}
          >
            <span>Download CV</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
