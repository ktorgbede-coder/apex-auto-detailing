import { Info, Quote, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import Reveal from '../ui/Reveal.jsx';
import { testimonials } from '../../data/content.js';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="section section--surface" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Client words"
          id="reviews-title"
          title={
            <>
              Trusted with cars <br className="br-desktop" />
              people <em>love.</em>
            </>
          }
          actions={
            <p className="note-chip">
              <Info size={14} aria-hidden="true" />
              Sample testimonials for demonstration
            </p>
          }
        />

        <ul role="list" className="reviews">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={(i % 2) * 100} className="review">
              <figure className="review__figure">
                <div className="review__top">
                  <Quote size={28} strokeWidth={1.25} className="review__mark" aria-hidden="true" />
                  <span className="review__stars" role="img" aria-label="Rated 5 out of 5">
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star key={s} size={14} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </span>
                </div>
                <blockquote className="review__quote">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="review__by">
                  <span className="review__name">
                    {t.name} <span className="muted">· {t.location}</span>
                  </span>
                  <span className="label">
                    {t.vehicle} — <span className="label--gold">{t.service}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
