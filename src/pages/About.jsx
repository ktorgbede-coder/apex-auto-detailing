import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import ProcessSteps from '../components/sections/ProcessSteps.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import ServiceArea from '../components/sections/ServiceArea.jsx';
import Photo from '../components/ui/Photo.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { images } from '../data/images.js';
import './About.css';

const values = [
  {
    title: 'Passion',
    text: 'We are car people first. We notice the things owners notice, and the things they haven’t seen yet.',
  },
  {
    title: 'Precision',
    text: 'Measured paint, controlled lighting and a written checklist for every service. Nothing left to habit.',
  },
  {
    title: 'Protection',
    text: 'Every decision favors the long-term health of your paint, leather and trim over a quick shine.',
  },
  {
    title: 'Partnership',
    text: 'Honest advice, clear pricing and follow-up care. Many clients have been with us since their first wash.',
  },
];

const strip = [
  { image: images.handWash, caption: 'Hand-washed, never automated' },
  { image: images.cabinWheel, caption: 'Leather cleaned and conditioned' },
  { image: images.headlightAudi, caption: 'Inspected under LED light' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Apex Auto Detailing is a Deerfield Beach mobile detailing studio built by car enthusiasts around precision, protection and customer care."
      />
      <PageHero
        eyebrow="About"
        title={
          <>
            Driven by the <em>details.</em>
          </>
        }
        lead="Apex started with one simple belief: the cars people care about deserve the same care they would give them."
        image={images.rollsPalms}
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container story">
          <Reveal className="story__media photo-frame">
            <Photo image={images.porscheSunset} ratio={4 / 5} widths={[480, 800, 1200]} sizes="(min-width: 64rem) 45vw, 100vw" />
          </Reveal>
          <Reveal className="story__text" delay={100}>
            <p className="label label--gold">Our story</p>
            <h2 id="story-title" className="display h-md">
              Built by enthusiasts, <em>for enthusiasts.</em>
            </h2>
            <p className="story__lead">
              Apex Auto Detailing grew out of weekends spent perfecting our own cars in a Deerfield Beach garage. Friends
              asked, then neighbors, then their friends.
            </p>
            <p className="muted">
              We saw what most quick washes leave behind: swirl marks from dirty mitts, dressings that crack dashboards,
              and coatings sprayed on over defects. So we built a business around doing it properly, with measured
              methods, professional products and the patience to finish the job right.
            </p>
            <p className="muted">
              Today we bring a fully equipped mobile studio to clients from Boca Raton to Fort Lauderdale. Whether it’s a
              daily-driven SUV or a weekend exotic, every car gets the same inspection, the same process and the same
              standard.
            </p>
            <p className="story__sign">— The Apex team</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            index="01"
            eyebrow="What we stand for"
            id="values-title"
            title={
              <>
                Four principles. <em>No exceptions.</em>
              </>
            }
          />
          <ul role="list" className="values">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 90} className="values__item">
                <span className="values__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="values__title">{v.title}</h3>
                <p className="muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-label="Our philosophy">
        <div className="container container--narrow">
          <Reveal as="figure" className="manifesto">
            <blockquote>
              <p className="display h-md">
                We don’t judge a detail by how it looks in the driveway. We judge it by how it looks{' '}
                <em>six months later.</em>
              </p>
            </blockquote>
            <figcaption className="label">Apex philosophy</figcaption>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="about-process">
        <div className="container">
          <ProcessSteps headingId="about-process" title="How every appointment runs" />
          <ul role="list" className="strip">
            {strip.map((s, i) => (
              <Reveal as="li" key={s.caption} delay={i * 100}>
                <figure className="strip__item">
                  <div className="photo-frame strip__media">
                    <Photo image={s.image} ratio={1} widths={[400, 600, 900]} sizes="(min-width: 48rem) 33vw, 100vw" />
                  </div>
                  <figcaption className="label">{s.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ServiceArea index="02" />
      <BookingCta image={images.porscheMountain} />
    </>
  );
}
