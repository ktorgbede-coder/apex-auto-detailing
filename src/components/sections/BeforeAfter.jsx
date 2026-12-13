import { useRef, useState } from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import CompareSlider from '../ui/CompareSlider.jsx';
import Reveal from '../ui/Reveal.jsx';
import { comparisons } from '../../data/content.js';
import './BeforeAfter.css';

/** Tabbed before/after showcase (WAI-ARIA tabs pattern with arrow-key support). */
export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const current = comparisons[active];

  const onKeyDown = (event) => {
    const last = comparisons.length - 1;
    const keys = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last };
    if (!(event.key in keys)) return;
    event.preventDefault();
    let next = keys[event.key];
    if (next > last) next = 0;
    if (next < 0) next = last;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section" aria-labelledby="results-title">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Results"
          id="results-title"
          title={
            <>
              See the <em>difference.</em>
            </>
          }
          lead="Drag the handle, or focus it and use the arrow keys, to compare. Correction removes defects. Protection keeps the result."
        />

        <Reveal className="ba">
          <div className="ba__bar">
            <div className="ba__tabs" role="tablist" aria-label="Comparison type">
              {comparisons.map((c, i) => (
                <button
                  key={c.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`ba-tab-${c.id}`}
                  aria-selected={i === active}
                  aria-controls="ba-panel"
                  tabIndex={i === active ? 0 : -1}
                  className="ba__tab"
                  onClick={() => setActive(i)}
                  onKeyDown={onKeyDown}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <p className="note-chip">
              <Info size={14} aria-hidden="true" />
              Before states are simulated for illustration
            </p>
          </div>

          <div id="ba-panel" role="tabpanel" aria-labelledby={`ba-tab-${current.id}`} className="ba__panel">
            <CompareSlider
              key={current.id}
              image={current.image}
              title={current.title}
              variant={current.id === 'interior' ? 'interior' : 'paint'}
              sizes="(min-width: 80rem) 1280px, 100vw"
              ratio={16 / 9}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
