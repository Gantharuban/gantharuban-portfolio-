export default function SectionHeading({ number, label, title, subtitle, align = 'left' }) {
  return (
    <div className={`section-heading section-heading-${align} reveal-heading`}>
      <div className="section-label-row">
        <span className="section-number-accent">{number}</span>
        <span className="section-label-divider">/</span>
        <span className="section-label-text">{label}</span>
      </div>

      <h2 className="section-title-main">{title}</h2>

      {subtitle && <p className="section-subtitle-main">{subtitle}</p>}
    </div>
  );
}
