import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, ArrowUpRight, Send, Copy, Check } from 'lucide-react';
import { site } from '../../data/site.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const initial = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  else if (values.message.trim().length < 20) errors.message = 'Please add a bit more detail (at least 20 characters).';
  return errors;
}

export function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please fix the highlighted fields before sending.' });
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${values.subject.trim()}`);
    const body = encodeURIComponent(
      `Hi Naceur,\n\n${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
    );

    // Transparent fallback: open the user's mail client (no fake backend).
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      message: 'Your email app should open with the message pre-filled. If it does not, you can email me directly at ' + site.email + '.',
    });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: select text via prompt-less manual copy hint
      setCopied(false);
      setStatus({ type: 'info', message: `Email address: ${site.email}` });
    }
  };

  return (
    <section id="contact" className="section-pad" aria-label="Contact" style={{ background: '#0D1015' }}>
      <div className="container-shell">
        <SectionHeading
          kicker="Contact"
          title="Let’s build something meaningful."
          description="I'm open to internship and PFE opportunities in Edge AI, Computer Vision, Embedded Systems, IoT, and Software Development. If you think my profile could be a fit, I’d be glad to talk."
        />

        <div className="contact-grid">
          <Reveal delay={0.05}>
            <div className="contact-left">
              <p className="contact-lead">
                The fastest way to reach me is by email. You can also find me on LinkedIn and GitHub.
              </p>

              <div className="contact-cards">
                <a className="contact-card" href={`mailto:${site.email}`}>
                  <span className="contact-card-icon"><Mail size={20} aria-hidden="true" /></span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">Email</span>
                    <span className="contact-card-value">{site.email}</span>
                  </span>
                  <ArrowUpRight size={16} className="contact-card-arrow" aria-hidden="true" />
                </a>

                <a className="contact-card" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card-icon"><Linkedin size={20} aria-hidden="true" /></span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">LinkedIn</span>
                    <span className="contact-card-value">naceur-zidi-2694b239b</span>
                  </span>
                  <ArrowUpRight size={16} className="contact-card-arrow" aria-hidden="true" />
                </a>

                <a className="contact-card" href={site.github} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card-icon"><Github size={20} aria-hidden="true" /></span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">GitHub</span>
                    <span className="contact-card-value">github.com/si-naceur</span>
                  </span>
                  <ArrowUpRight size={16} className="contact-card-arrow" aria-hidden="true" />
                </a>

                <div className="contact-card contact-card-static">
                  <span className="contact-card-icon"><MapPin size={20} aria-hidden="true" /></span>
                  <span className="contact-card-body">
                    <span className="contact-card-label">Location</span>
                    <span className="contact-card-value">{site.location}</span>
                  </span>
                </div>
              </div>

              <div className="contact-copy-row">
                <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span>{copied ? 'Email copied' : 'Copy email address'}</span>
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    className={`input-field ${errors.name ? 'error' : ''}`}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={onChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  <p className="field-error" id="name-error" role="status">{errors.name || ''}</p>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    className={`input-field ${errors.email ? 'error' : ''}`}
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={onChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  <p className="field-error" id="email-error" role="status">{errors.email || ''}</p>
                </div>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  className={`input-field ${errors.subject ? 'error' : ''}`}
                  type="text"
                  placeholder="Internship / PFE opportunity"
                  value={values.subject}
                  onChange={onChange}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                <p className="field-error" id="subject-error" role="status">{errors.subject || ''}</p>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className={`input-field ${errors.message ? 'error' : ''}`}
                  placeholder="Tell me about the opportunity or project..."
                  value={values.message}
                  onChange={onChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                <p className="field-error" id="message-error" role="status">{errors.message || ''}</p>
              </div>

              <div className="form-footer">
                <button type="submit" className="btn-primary">
                  <span>Send message</span>
                  <Send size={15} aria-hidden="true" />
                </button>
                <p className="form-note">
                  This form opens your email app with the message pre-filled (no backend).
                </p>
              </div>

              <div className={`form-status form-status-${status.type}`} role="status" aria-live="polite">
                {status.message}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
