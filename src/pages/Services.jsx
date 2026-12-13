import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import PageHero from '../components/sections/PageHero.jsx';
import ServiceDetail from '../components/sections/ServiceDetail.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import FaqList from '../components/ui/FaqList.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { formatPrice, PRICING_NOTE, services } from '../data/services.js';
import { generalFaqs } from '../data/faqs.js';
import { images } from '../data/images.js';
import './Services.css';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        kicker="Car detailing services in Deerfield Beach, FL"
        title={
          <>
            Every service, <em>one standard.</em>
          </>
        }
        lead="Mobile exterior and interior detailing, paint correction, ceramic coating and maintenance plans for Deerfield Beach, Boca Raton, Pompano Beach and Fort Lauderdale. Every service includes an inspection, paint-safe methods and an honest recommendation."
        image={images.amgGtR}
      >
        <p className="note-chip">
          <Info size={14} aria-hidden="true" />
          {PRICING_NOTE}
        </p>
      </PageHero>

      <section className="section" aria-label="Our services">
        <div className="container">
          {services.map((service, i) => (
            <ServiceDetail key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="compare-title">
        <div className="container">
          <SectionHeading
            eyebrow="At a glance"
            id="compare-title"
            title="Compare detailing services"
            lead="Starting prices are illustrative and assume a sedan or coupe in typical condition."
          />
          <Reveal className="table-wrap" tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className="compare-table">
              <caption className="visually-hidden">Detailing services compared by purpose, duration and starting price</caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">Best for</th>
                  <th scope="col">Duration</th>
                  <th scope="col">From*</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">
                      <Link to={`/services/${s.slug}`}>{s.name}</Link>
                    </th>
                    <td>{s.summary}</td>
                    <td className="nowrap">{s.duration}</td>
                    <td className="nowrap compare-table__price">
                      {formatPrice(s.priceFrom)}
                      {s.priceSuffix && <span className="muted"> {s.priceSuffix}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="label services__footnote">* {PRICING_NOTE}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="FAQ"
            id="faq-title"
            title="Car detailing questions, answered"
            lead={
              <>
                For deeper reading, see our <Link to="/guides">car care guides</Link>.
              </>
            }
          />
          <FaqList faqs={generalFaqs} />
        </div>
      </section>

      <BookingCta image={images.amgHarbor} />
    </>
  );
}
