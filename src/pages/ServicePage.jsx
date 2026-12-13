import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, Phone, Tag } from 'lucide-react';
import PageHero from '../components/sections/PageHero.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import FaqList from '../components/ui/FaqList.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Button from '../components/ui/Button.jsx';
import NotFound from './NotFound.jsx';
import { formatPrice, getService, PRICING_NOTE, services } from '../data/services.js';
import { getGuide } from '../data/guides.js';
import { site } from '../data/site.js';
import './ServicePage.css';

/** Dedicated page per service: /services/:slug */
export default function ServicePage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFound />;

  const { name, headline, summary, body, idealFor, includes, faqs, image, priceFrom, priceSuffix, duration } = service;
  const guide = getGuide(service.guide);
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={name}
        crumbs={[{ label: 'Services', to: '/services' }]}
        kicker={`${name} · Deerfield Beach, FL`}
        title={
          <>
            {headline[0]} <em>{headline[1]}</em>
          </>
        }
        lead={summary}
        image={image}
      />

      <section className="section" aria-labelledby="overview-title">
        <div className="container service-page">
          <Reveal className="service-page__body">
            <h2 id="overview-title" className="label label--gold">
              Overview
            </h2>
            {body.map((p) => (
              <p key={p.slice(0, 24)} className="service-page__p">
                {p}
              </p>
            ))}

            <h2 className="label label--gold service-page__subhead">What’s included</h2>
            <ul className="check-list service-page__includes">
              {includes.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <aside className="service-page__aside" aria-label={`${name} at a glance`}>
            <Reveal className="service-card" delay={100}>
              <dl className="service-card__meta">
                <div>
                  <dt className="label">
                    <Tag size={14} aria-hidden="true" /> Starting at
                  </dt>
                  <dd>
                    {formatPrice(priceFrom)}
                    {priceSuffix && <span className="muted"> {priceSuffix}</span>}
                  </dd>
                </div>
                <div>
                  <dt className="label">
                    <Clock size={14} aria-hidden="true" /> Duration
                  </dt>
                  <dd>{duration}</dd>
                </div>
              </dl>
              <p className="service-card__note">{PRICING_NOTE}</p>

              <h2 className="label label--gold">Ideal for</h2>
              <ul className="service-card__ideal">
                {idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <Button to={`/contact?service=${slug}`} block aria-label={`Book this service: ${name}`}>
                Book this service
              </Button>
              <Button href={site.phoneHref} variant="outline" icon={Phone} block>
                {site.phone}
              </Button>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="service-faq-title">
        <div className="container container--narrow">
          <SectionHeading eyebrow="FAQ" id="service-faq-title" title={`${name} questions`} />
          <FaqList faqs={faqs} />
          {guide && (
            <Reveal className="service-page__guide">
              <p className="label label--gold">Related guide</p>
              <Link to={`/guides/${guide.slug}`} className="service-page__guide-link">
                {guide.title}
                <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <p className="muted">{guide.excerpt}</p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="other-services-title">
        <div className="container">
          <h2 id="other-services-title" className="label label--gold service-page__others-title">
            Other detailing services
          </h2>
          <ul role="list" className="service-page__others">
            {others.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>
                  <span>{s.name}</span>
                  <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
