import { MapPin } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import ServiceMap from '../ui/ServiceMap.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { serviceAreas } from '../../data/site.js';
import './ServiceArea.css';

export default function ServiceArea({ index = '05' }) {
  return (
    <section className="section" aria-labelledby="area-title">
      <div className="container area">
        <div className="area__text">
          <SectionHeading
            index={index}
            eyebrow="Service area"
            id="area-title"
            title={
              <>
                South Florida’s <em>Gold Coast.</em>
              </>
            }
            lead="Based in Deerfield Beach, we bring a fully equipped mobile setup to homes, offices and condo garages across south Palm Beach and Broward counties."
          />

          <Reveal>
            <h3 className="label label--gold area__subhead">Core cities</h3>
            <ul role="list" className="area__primary">
              {serviceAreas.primary.map((city) => (
                <li key={city}>
                  <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                  {city}
                </li>
              ))}
            </ul>

            <h3 className="label label--gold area__subhead">Also serving</h3>
            <ul role="list" className="area__chips">
              {serviceAreas.surrounding.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>

            <p className="area__cta">
              <Button to="/service-area" variant="link">
                See how we work in your city
              </Button>
              <Button to="/contact" variant="link">
                Ask about your address
              </Button>
            </p>
          </Reveal>
        </div>

        <Reveal className="area__map" delay={120}>
          <ServiceMap />
        </Reveal>
      </div>
    </section>
  );
}
