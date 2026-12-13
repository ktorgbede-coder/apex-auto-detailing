import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageHero from '../components/sections/PageHero.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ServiceMap from '../components/ui/ServiceMap.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { areaDetails } from '../data/areas.js';
import { serviceAreas } from '../data/site.js';
import { getService } from '../data/services.js';
import { images } from '../data/images.js';
import './ServiceAreaPage.css';

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        eyebrow="Service area"
        kicker="Mobile car detailing across South Florida"
        title={
          <>
            Where we <em>detail.</em>
          </>
        }
        lead="Based in Deerfield Beach, we bring a fully equipped mobile setup to homes, offices and condo garages across south Palm Beach and Broward counties, including Boca Raton, Pompano Beach and Fort Lauderdale."
        image={images.bmwPalms}
      />

      <section className="section" aria-label="Service area overview">
        <div className="container area-page__intro">
          <Reveal className="area-page__jump">
            <h2 className="label label--gold">Jump to a city</h2>
            <ul role="list">
              {areaDetails.map((a) => (
                <li key={a.id}>
                  <a href={`#${a.id}`}>
                    <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                    {a.city}
                  </a>
                </li>
              ))}
            </ul>
            <p className="muted">
              Everything we offer is available in every city we serve, and each visit is fully self-contained with our
              own water and power.
            </p>
          </Reveal>
          <Reveal className="area-page__map" delay={100}>
            <ServiceMap />
          </Reveal>
        </div>
      </section>

      {areaDetails.map((a, i) => (
        <section
          key={a.id}
          id={a.id}
          className={`section section--tight area-city ${i % 2 === 0 ? 'section--surface' : ''}`}
          aria-labelledby={`${a.id}-title`}
        >
          <div className="container area-city__inner">
            <Reveal className="area-city__head">
              <p className="label label--gold">{String(i + 1).padStart(2, '0')}</p>
              <h2 id={`${a.id}-title`} className="display h-sm">
                {a.heading}
              </h2>
            </Reveal>
            <Reveal className="area-city__body" delay={80}>
              {a.text.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <h3 className="label">Popular in {a.city}</h3>
              <ul role="list" className="area-city__links">
                {a.popular.map((slug) => {
                  const s = getService(slug);
                  return (
                    <li key={slug}>
                      <Link to={`/services/${slug}`}>{s.name}</Link>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="nearby-title">
        <div className="container">
          <SectionHeading
            eyebrow="Nearby communities"
            id="nearby-title"
            title="Also serving"
            lead="We regularly travel to these communities. If you’re nearby but don’t see your area, ask when you book."
          />
          <ul role="list" className="area__chips">
            {serviceAreas.surrounding.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
