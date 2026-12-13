import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Photo from '../ui/Photo.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { featuredServices, formatPrice } from '../../data/services.js';
import './FeaturedServices.css';

export default function FeaturedServices() {
  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="Services"
          id="featured-title"
          title={
            <>
              Detailing, refined <br className="br-desktop" />
              into a <em>craft.</em>
            </>
          }
          lead="From a meticulous maintenance wash to multi-stage paint correction and ceramic coating, every mobile detail we perform across Deerfield Beach and South Florida follows the same process and the same attention to detail."
          actions={
            <Button to="/services" variant="link">
              View all services
            </Button>
          }
        />

        <ul role="list" className="service-tiles">
          {featuredServices.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 90} className="service-tile is-zoomable">
              <div className="service-tile__media photo-frame">
                <Photo image={service.image} ratio={4 / 5} widths={[400, 600, 800]} sizes="(min-width: 64rem) 25vw, (min-width: 40rem) 50vw, 100vw" alt="" />
              </div>
              <div className="service-tile__body">
                <p className="label">
                  <span className="label--gold">{String(i + 1).padStart(2, '0')}</span>
                  {service.popular && <span className="service-tile__badge">Most booked</span>}
                </p>
                <h3 className="service-tile__title">
                  <Link to={`/services/${service.slug}`} className="service-tile__link">
                    {service.name}
                  </Link>
                </h3>
                <p className="service-tile__summary">{service.summary}</p>
                <p className="service-tile__meta">
                  <span>
                    From <strong>{formatPrice(service.priceFrom)}</strong>
                    <span className="service-tile__asterisk" aria-hidden="true">*</span>
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" className="service-tile__icon" />
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="service-tiles__note label">* Illustrative starting prices for sedans and coupes.</p>
      </div>
    </section>
  );
}
