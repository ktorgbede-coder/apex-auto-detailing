import { Info } from 'lucide-react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import ServiceDetail from '../components/sections/ServiceDetail.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { formatPrice, PRICING_NOTE, services } from '../data/services.js';
import { images } from '../data/images.js';
import './Services.css';

const faqs = [
  {
    q: 'Do you need access to my water or electricity?',
    a: 'No. Our mobile unit carries its own filtered water and power. We just need enough space to work safely around the vehicle, ideally in shade or a garage.',
  },
  {
    q: 'How long does a ceramic coating last in Florida?',
    a: 'It depends on the package and on maintenance. With regular coating-safe washes, our 2-, 5- and 7-year packages are rated to hold their gloss and water behavior for those periods. Intense UV and salt air make maintenance especially important here.',
  },
  {
    q: 'What happens if it rains on my appointment day?',
    a: 'For washes and interiors we can often work in a garage or under cover. Correction and coating need controlled conditions, so we will reschedule at no cost if the weather won’t allow a proper result.',
  },
  {
    q: 'Is paint correction safe for my clear coat?',
    a: 'Yes, when it is measured. We take paint depth readings before polishing and always choose the least aggressive method that gets the result, so clear coat is removed only where it has to be.',
  },
  {
    q: 'How should I prepare for my appointment?',
    a: 'Remove personal items from the cabin and trunk, and let us know about any problem areas when you book. Leave the rest to us.',
  },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Detailing Services & Pricing"
        description="Exterior and interior detailing, paint correction, ceramic coating and maintenance plans in Deerfield Beach, Boca Raton and Fort Lauderdale. View what’s included and starting prices."
      />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Every service, <em>one standard.</em>
          </>
        }
        lead="Choose a single detail or a full restoration. Each one includes an inspection, paint-safe methods and an honest recommendation."
        image={images.amgGtR}
      >
        <p className="note-chip">
          <Info size={14} aria-hidden="true" />
          {PRICING_NOTE}
        </p>
      </PageHero>

      <section className="section" aria-label="Service details">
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
            title="Compare services"
            lead="Starting prices are illustrative and assume a sedan or coupe in typical condition."
          />
          <Reveal className="table-wrap" tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className="compare-table">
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
                      <a href={`#${s.slug}`}>{s.name}</a>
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
          <SectionHeading eyebrow="FAQ" id="faq-title" title="Good questions" />
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q} className="faq__item">
                <summary className="faq__q">
                  <span>{f.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </summary>
                <p className="faq__a">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BookingCta image={images.amgHarbor} />
    </>
  );
}
