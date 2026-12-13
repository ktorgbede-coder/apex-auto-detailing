import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Photo from '../ui/Photo.jsx';
import Reveal from '../ui/Reveal.jsx';
import Button from '../ui/Button.jsx';
import { guides } from '../../data/guides.js';
import './GuidesTeaser.css';

/** Guide cards. Used on the home page (teaser) and as the /guides index grid. */
export function GuideCards({ items, headingLevel = 3, sizes = '(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw' }) {
  const Heading = `h${headingLevel}`;
  return (
    <ul role="list" className="guide-cards">
      {items.map((g, i) => (
        <Reveal as="li" key={g.slug} delay={(i % 3) * 90} className="guide-card is-zoomable">
          <div className="guide-card__media photo-frame">
            <Photo image={g.image} ratio={16 / 10} widths={[480, 800]} sizes={sizes} alt="" />
          </div>
          <div className="guide-card__body">
            <p className="label">
              <span className="label--gold">Guide</span> · {g.readMinutes} min read
            </p>
            <Heading className="guide-card__title">
              <Link to={`/guides/${g.slug}`} className="guide-card__link">
                {g.title}
              </Link>
            </Heading>
            <p className="guide-card__excerpt">{g.excerpt}</p>
            <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" className="guide-card__icon" />
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export default function GuidesTeaser({ index = '05' }) {
  return (
    <section className="section section--ruled" aria-labelledby="guides-teaser-title">
      <div className="container">
        <SectionHeading
          index={index}
          eyebrow="Car care guides"
          id="guides-teaser-title"
          title={
            <>
              Know your <em>finish.</em>
            </>
          }
          lead="Straight answers on ceramic coating, paint correction and how to keep a car looking its best in South Florida."
          actions={
            <Button to="/guides" variant="link">
              All car care guides
            </Button>
          }
        />
        <GuideCards items={guides.slice(0, 3)} />
      </div>
    </section>
  );
}
