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

// Widths must match the <link rel="preload"> in index.html so the preloaded
// file is reused rather than downloaded twice.
const HERO_WIDTHS = [800, 1400, 2000];

export default function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Photo image={images.heroSedan} widths={HERO_WIDTHS} sizes="100vw" priority />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="label label--gold hero__kicker">
            Premium mobile detailing <span aria-hidden="true">·</span> Deerfield Beach, FL
          </p>
          <h1 id="hero-title" className="display h-xl hero__title">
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
