import PageHero from '../components/sections/PageHero.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import { GuideCards } from '../components/sections/GuidesTeaser.jsx';
import { guides } from '../data/guides.js';
import { images } from '../data/images.js';

export default function Guides() {
  return (
    <>
      <PageHero
        eyebrow="Guides"
        kicker="Car care and detailing guides"
        title={
          <>
            Know your <em>finish.</em>
          </>
        }
        lead="Practical, no-nonsense advice for South Florida drivers: what detailing really does, how protection compares, and how to keep a car looking its best in sun, salt air and lovebug season."
        image={images.headlightMacro}
      />
      <section className="section" aria-labelledby="all-guides-title">
        <div className="container">
          <h2 id="all-guides-title" className="visually-hidden">
            All guides
          </h2>
          <GuideCards items={guides} />
        </div>
      </section>
      <BookingCta />
    </>
  );
}
