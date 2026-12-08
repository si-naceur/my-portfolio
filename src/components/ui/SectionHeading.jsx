import { Reveal } from './Reveal.jsx';

export function SectionHeading({ kicker, title, description, align = 'left', className = '' }) {
  return (
    <div className={className} style={{ textAlign: align, maxWidth: align === 'center' ? 760 : undefined, marginInline: align === 'center' ? 'auto' : undefined }}>
      <Reveal>
        <p className="section-kicker" style={align === 'center' ? { justifyContent: 'center' } : undefined}>
          <span>{kicker}</span>
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.1}>
          <p className="section-desc" style={align === 'center' ? { marginInline: 'auto' } : undefined}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
