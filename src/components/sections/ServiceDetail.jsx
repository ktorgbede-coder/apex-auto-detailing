import { Check, Clock, Tag } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Photo from '../ui/Photo.jsx';
import Reveal from '../ui/Reveal.jsx';
import { formatPrice } from '../../data/services.js';
import './ServiceDetail.css';

/** Full service presentation used on the Services page (alternating layout). */
export default function ServiceDetail({ service, index }) {
  const { slug, name, icon: Icon, image, description, includes, priceFrom, priceSuffix, duration, popular } = service;
  const num = String(index + 1).padStart(2, '0');

  return (
    <article id={slug} className={`service-detail ${index % 2 ? 'is-flipped' : ''}`} aria-labelledby={`${slug}-title`}>
      <Reveal className="service-detail__media photo-frame">
        <Photo image={image} ratio={4 / 3} widths={[480, 800, 1200]} sizes="(min-width: 64rem) 50vw, 100vw" />
        <span className="service-detail__num" aria-hidden="true">
          {num}
        </span>
      </Reveal>

      <Reveal className="service-detail__body" delay={100}>
        <p className="service-detail__eyebrow label">
          <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="label--gold" />
          <span>Service {num}</span>
          {popular && <span className="service-detail__badge">Most booked</span>}
        </p>
        <h2 id={`${slug}-title`} className="display h-sm">
          {name}
        </h2>
        <p className="service-detail__desc">{description}</p>

        <h3 className="label label--gold">What’s included</h3>
        <ul className="check-list service-detail__includes">
          {includes.map((item) => (
            <li key={item}>
              <Check size={16} strokeWidth={2} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <dl className="service-detail__meta">
          <div>
            <dt className="label">
              <Tag size={14} aria-hidden="true" /> Starting at
            </dt>
            <dd>
              {formatPrice(priceFrom)}
              {priceSuffix && <span className="muted"> {priceSuffix}</span>}
              <span className="service-detail__illustrative">Illustrative</span>
            </dd>
          </div>
          <div>
            <dt className="label">
              <Clock size={14} aria-hidden="true" /> Duration
            </dt>
            <dd>{duration}</dd>
          </div>
        </dl>

        <Button to={`/contact?service=${slug}`} aria-label={`Book this service: ${name}`}>
          Book this service
        </Button>
      </Reveal>
    </article>
  );
}
