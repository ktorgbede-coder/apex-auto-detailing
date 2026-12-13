import Button from '../ui/Button.jsx';
import Photo from '../ui/Photo.jsx';
import { images } from '../../data/images.js';
import './HomeHero.css';

const specs = [
  { k: 'Service', v: 'Fully mobile' },
  { k: 'Specialty', v: 'Paint correction' },
  { k: 'Protection', v: 'Ceramic coating' },
  { k: 'Coverage', v: 'Boca → Fort Lauderdale' },
];

// Shared with the build-time <link rel="preload"> so the preloaded file is reused.
import { HERO_WIDTHS } from '../../seo/meta.js';

export default function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Photo image={images.heroSedan} widths={HERO_WIDTHS} sizes="100vw" priority />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id="hero-title" className="display h-xl hero__title">
            {/* Topic + location inside the H1 for search; styled as a small label */}
            <span className="hero__kicker">Mobile car detailing in Deerfield Beach, FL</span>
            <span className="hero__line">Perfection</span>{' '}
            <span className="hero__line">is in the</span>{' '}
            <span className="hero__line">
              <em>details.</em>
            </span>
          </h1>
          <p className="lead hero__lead">
            Hand-finished exterior and interior detailing, paint correction and ceramic coating, brought to your driveway
            anywhere from Boca Raton to Fort Lauderdale.
          </p>
          <div className="hero__actions">
            <Button to="/contact">Book Your Detail</Button>
            <Button to="/services" variant="outline">
              Explore Services
            </Button>
          </div>
        </div>
      </div>

      <div className="container hero__specs-wrap">
        <dl className="hero__specs">
          {specs.map((s, i) => (
            <div key={s.k} className="hero__spec" style={{ '--i': i }}>
              <dt className="label">
                <span className="label--gold">{String(i + 1).padStart(2, '0')}</span> {s.k}
              </dt>
              <dd>{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
