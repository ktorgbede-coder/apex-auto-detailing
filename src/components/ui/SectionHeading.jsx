import Reveal from './Reveal.jsx';
import './SectionHeading.css';

/**
 * Consistent section header: mono index label → display title → lead copy.
 * `actions` renders on the right on wide screens (e.g. "All services" link).
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  id,
  as: Heading = 'h2',
  align = 'start',
  actions,
  size = 'md',
}) {
  return (
    <Reveal as="header" className={`section-heading section-heading--${align}`}>
      <div className="section-heading__text">
        {(index || eyebrow) && (
          <p className="section-heading__eyebrow label">
            {index && <span className="label--gold">{index}</span>}
            {index && eyebrow && <span className="section-heading__rule" aria-hidden="true" />}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <Heading id={id} className={`display h-${size}`}>
          {title}
        </Heading>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {actions && <div className="section-heading__actions">{actions}</div>}
    </Reveal>
  );
}
