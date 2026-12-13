import Reveal from '../ui/Reveal.jsx';
import { processSteps } from '../../data/content.js';
import './ProcessSteps.css';

/**
 * `level` sets the heading level of the block title (steps are one level
 * deeper), so the outline stays sequential wherever it is placed.
 */
export default function ProcessSteps({ headingId = 'process-title', title = 'The Apex process', level = 3 }) {
  const Title = `h${level}`;
  const Step = `h${level + 1}`;
  return (
    <div className="process">
      <Title id={headingId} className="label label--gold process__title">
        {title}
      </Title>
      <ol className="process__list" aria-labelledby={headingId}>
        {processSteps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 110} className="process__step">
            <span className="process__num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <Step className="process__name">{step.title}</Step>
            <p className="process__text">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
