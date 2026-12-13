import SectionHeading from '../ui/SectionHeading.jsx';
import Photo from '../ui/Photo.jsx';
import Reveal from '../ui/Reveal.jsx';
import ProcessSteps from './ProcessSteps.jsx';
import { reasons } from '../../data/content.js';
import { images } from '../../data/images.js';
import './WhyApex.css';

export default function WhyApex() {
  return (
    <section className="section section--surface why" aria-labelledby="why-title">
      <div className="container">
        <div className="why__grid">
          <div className="why__intro">
            <SectionHeading
              index="02"
              eyebrow="Why Apex"
              id="why-title"
              title={
                <>
                  Obsessive by <em>design.</em>
                </>
              }
              lead="Most damage to modern paint comes from careless washing. We built Apex around the opposite: patience, proven methods and a finish we would put our name on."
            />
            <Reveal className="why__figure photo-frame">
              <Photo image={images.headlightMacro} ratio={4 / 3} widths={[480, 800, 1200]} sizes="(min-width: 64rem) 40vw, 100vw" />
            </Reveal>
          </div>

          <ul role="list" className="why__reasons">
            {reasons.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={(i % 2) * 90} className="why__reason">
                <span className="why__icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <h3 className="why__reason-title">{title}</h3>
                <p className="why__reason-text">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="why__process">
          <ProcessSteps />
        </div>
      </div>
    </section>
  );
}
