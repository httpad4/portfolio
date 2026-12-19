/**
 * Plain section header for the sidebar layout: a clean h2 plus subtitle.
 * The h2 carries the accessible section name so assistive tech and the
 * command palette both land on "Projects" etc.
 */
export default function SectionHeading({ section }) {
  const { id, label, subtitle } = section;

  return (
    <header className="section-head">
      <h2 id={`${id}-heading`} className="section-heading" tabIndex={-1}>
        {label}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
