import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { site } from '../../data/site.js';

const flowNodes = ['Capture', 'Process', 'Infer', 'Connect', 'Deliver'];

function HeroVisual({ reduced }) {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual-frame">
        <div className="hero-glow hero-glow-a" />
        <div className="hero-glow hero-glow-b" />
        <div className="hero-grid-lines" />
        <svg viewBox="0 0 520 520" className="hero-orbit-svg" role="presentation">
          <defs>
            <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B9F06A" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#B9F06A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B9F06A" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#6EE7C8" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Orbit rings */}
          <circle cx="260" cy="260" r="210" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          <circle cx="260" cy="260" r="150" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
          <circle cx="260" cy="260" r="90" fill="none" stroke="rgba(185,240,106,0.18)" strokeWidth="1" />
          <circle cx="260" cy="260" r="90" fill="none" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="6 10" className={reduced ? '' : 'orbit-dash'} />

          {/* Cross lines */}
          <line x1="260" y1="40" x2="260" y2="480" stroke="rgba(255,255,255,0.04)" />
          <line x1="40" y1="260" x2="480" y2="260" stroke="rgba(255,255,255,0.04)" />

          {/* Connection lines to nodes */}
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const rad = ((angle - 90) * Math.PI) / 180;
            const x = 260 + Math.cos(rad) * 150;
            const y = 260 + Math.sin(rad) * 150;
            return (
              <g key={angle}>
                <line x1="260" y1="260" x2={x} y2={y} stroke="rgba(185,240,106,0.12)" strokeWidth="1" />
                <circle cx={x} cy={y} r="4" fill="#0A0C10" stroke={i === 0 ? '#B9F06A' : '#6EE7C8'} strokeWidth="1.5" />
                <circle cx={x} cy={y} r="10" fill="none" stroke={i === 0 ? 'rgba(185,240,106,0.25)' : 'rgba(110,231,200,0.15)'} strokeWidth="1" />
              </g>
            );
          })}

          {/* Core */}
          <circle cx="260" cy="260" r="54" fill="url(#coreGrad)" opacity="0.15" />
          <circle cx="260" cy="260" r="38" fill="#11161D" stroke="#B9F06A" strokeWidth="1.5" />
          <circle cx="260" cy="260" r="32" fill="none" stroke="rgba(185,240,106,0.25)" strokeWidth="1" />
          <text x="260" y="255" textAnchor="middle" fontFamily="Sora, sans-serif" fontSize="11" fontWeight="700" fill="#B9F06A" letterSpacing="2">NZ</text>
          <text x="260" y="272" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7" fill="#A6AFB8" letterSpacing="1.5">SYSTEMS</text>

          {/* Outer node labels */}
          {[
            { angle: -90, label: 'CAPTURE', sub: 'Sensors / Camera' },
            { angle: -18, label: 'PROCESS', sub: 'OpenCV / Edge' },
            { angle: 54, label: 'INFER', sub: 'AI / Vision' },
            { angle: 126, label: 'CONNECT', sub: 'MQTT / APIs' },
            { angle: 198, label: 'DELIVER', sub: 'App / Dashboard' },
          ].map((node) => {
            const rad = ((node.angle) * Math.PI) / 180;
            const r = 210;
            const x = 260 + Math.cos(rad) * r;
            const y = 260 + Math.sin(rad) * r;
            const anchor = Math.abs(x - 260) < 10 ? 'middle' : x > 260 ? 'start' : 'end';
            const dx = Math.abs(x - 260) < 10 ? 0 : x > 260 ? 16 : -16;
            const dy = y < 260 ? -14 : 22;
            return (
              <g key={node.label}>
                <text x={x + dx} y={y + dy} textAnchor={anchor} fontFamily="Sora, sans-serif" fontSize="10" fontWeight="600" fill="#E6EAEF" letterSpacing="1.5">{node.label}</text>
                <text x={x + dx} y={y + dy + 14} textAnchor={anchor} fontFamily="DM Sans, sans-serif" fontSize="8" fill="#7B8591" letterSpacing="0.3">{node.sub}</text>
              </g>
            );
          })}

          {/* Floating dots */}
          <circle cx="110" cy="140" r="2" fill="#B9F06A" opacity="0.7" className={reduced ? '' : 'float-dot'} />
          <circle cx="420" cy="350" r="2" fill="#6EE7C8" opacity="0.7" className={reduced ? '' : 'float-dot float-dot-delay'} />
          <circle cx="430" cy="150" r="1.5" fill="#F3F5F7" opacity="0.4" />
        </svg>

        <div className="hero-visual-caption">
          <span className="hero-caption-dot" />
          <span>From hardware to interface</span>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-glow hero-bg-glow-1" />
        <div className="hero-bg-glow hero-bg-glow-2" />
      </div>

      <div className="container-shell hero-inner">
        <motion.div
          className="hero-copy"
          variants={reduce ? undefined : container}
          initial={reduce ? undefined : 'hidden'}
          animate={reduce ? undefined : 'show'}
        >
          <motion.div variants={reduce ? undefined : item} className="hero-kicker">
            <span className="hero-kicker-line" />
            <span className="hero-kicker-text">{site.location}</span>
            <span className="hero-kicker-sep" aria-hidden="true">/</span>
            <span className="hero-kicker-text">Portfolio 2026</span>
          </motion.div>

          <motion.p variants={reduce ? undefined : item} className="hero-overline">
            {site.headline}
          </motion.p>

          <motion.h1 variants={reduce ? undefined : item} className="hero-title">
            <span className="hero-title-line">NACEUR</span>
            <span className="hero-title-line hero-title-line-outline">ZIDI<span className="hero-title-dot">.</span></span>
          </motion.h1>

          <motion.p variants={reduce ? undefined : item} className="hero-domains">
            {site.domains.map((d, i) => (
              <span key={d} className="hero-domain">
                {d}
                {i < site.domains.length - 1 && <span className="hero-domain-sep" aria-hidden="true">·</span>}
              </span>
            ))}
          </motion.p>

          <motion.p variants={reduce ? undefined : item} className="hero-tagline">
            {site.tagline}
          </motion.p>

          <motion.div variants={reduce ? undefined : item} className="hero-actions">
            <a href="#projects" className="btn-primary" onClick={scrollToProjects}>
              <span>Explore my work</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-outline" onClick={scrollToContact}>
              <span>Contact me</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div variants={reduce ? undefined : item} className="hero-meta">
            <div className="hero-availability">
              <span className="hero-availability-dot" aria-hidden="true">
                <span className="hero-availability-ping" />
              </span>
              <span>{site.availability}</span>
            </div>
            <div className="hero-socials">
              <a className="icon-btn" href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a className="icon-btn" href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual-wrap"
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
        >
          <HeroVisual reduced={reduce} />
        </motion.div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <span className="hero-scroll-line" />
        <span className="hero-scroll-text">Scroll</span>
      </div>
    </section>
  );
}
