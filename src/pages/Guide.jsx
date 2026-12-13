import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageHero from '../components/sections/PageHero.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';
import Button from '../components/ui/Button.jsx';
import NotFound from './NotFound.jsx';
import { getGuide, guides, GUIDES_PUBLISHED } from '../data/guides.js';
import { getService } from '../data/services.js';
import './Guide.css';

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const published = new Date(`${GUIDES_PUBLISHED}T12:00:00`).toLocaleDateString('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

/** Guide article: /guides/:slug */
export default function Guide() {
  const { slug } = useParams();
  const guide = getGuide(slug);
  if (!guide) return <NotFound />;

  const service = getService(guide.service);
  const more = guides.filter((g) => g.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={guide.title}
        crumbs={[{ label: 'Guides', to: '/guides' }]}
        kicker={`Guide · ${guide.readMinutes} min read`}
        title={guide.title}
        lead={guide.excerpt}
        image={guide.image}
      >
        <p className="label guide__meta">
          By the Apex team · <time dateTime={GUIDES_PUBLISHED}>{published}</time>
        </p>
      </PageHero>

      <article className="section guide" aria-labelledby="page-title">
        <div className="container guide__layout">
          <div className="guide__content">
            <aside className="guide__takeaways" aria-labelledby="takeaways-title">
              <h2 id="takeaways-title" className="label label--gold">
                Key takeaways
              </h2>
              <ul>
                {guide.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </aside>

            {guide.sections.map((section) => (
              <section key={section.heading} className="guide__section" aria-labelledby={slugify(section.heading)}>
                <h2 id={slugify(section.heading)} className="guide__h2">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
                {section.list && (
                  <ul className="guide__list">
                    {section.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="guide__table-wrap" role="region" aria-labelledby={slugify(section.heading)} tabIndex={0}>
                    <table className="guide__table">
                      <thead>
                        <tr>
                          {section.table.head.map((h, i) => (
                            <th key={h || i} scope="col">
                              {h || <span className="visually-hidden">Attribute</span>}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row[0]}>
                            <th scope="row">{row[0]}</th>
                            {row.slice(1).map((cell, i) => (
                              <td key={i}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {service && (
              <div className="guide__cta">
                <p className="label label--gold">Related service</p>
                <h2 className="guide__cta-title">
                  {service.name} in Deerfield Beach &amp; South Florida
                </h2>
                <p className="muted">{service.description}</p>
                <div className="guide__cta-actions">
                  <Button to={`/services/${service.slug}`} variant="outline" aria-label={`About our ${service.name} service`}>
                    About our {service.name} service
                  </Button>
                  <Button to={`/contact?service=${service.slug}`} variant="link">
                    Book a detail
                  </Button>
                </div>
              </div>
            )}
          </div>

          <nav className="guide__more" aria-labelledby="more-guides-title">
            <h2 id="more-guides-title" className="label label--gold">
              More guides
            </h2>
            <ul role="list">
              {more.map((g) => (
                <li key={g.slug}>
                  <Link to={`/guides/${g.slug}`}>
                    <span>{g.title}</span>
                    <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>

      <BookingCta />
    </>
  );
}
