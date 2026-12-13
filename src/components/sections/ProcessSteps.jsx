import Reveal from '../ui/Reveal.jsx';
import { processSteps } from '../../data/content.js';
import './ProcessSteps.css';

export default function ProcessSteps({ headingId = 'process-title', title = 'The Apex process' }) {
  return (
    <div className="process">
      <h3 id={headingId} className="label label--gold process__title">
        {title}
      </h3>
      <ol className="process__list" aria-labelledby={headingId}>
        {processSteps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 110} className="process__step">
            <span className="process__num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h4 className="process__name">{step.title}</h4>
            <p className="process__text">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
