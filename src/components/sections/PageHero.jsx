import { Link } from 'react-router-dom';
import Photo from '../ui/Photo.jsx';
import { HERO_WIDTHS } from '../../seo/meta.js';
import './PageHero.css';

/**
 * Banner for inner pages: breadcrumb, H1, lead, optional background photo.
 *
 * `kicker` renders as a small descriptive line INSIDE the <h1>, so each page's
 * main heading states its topic and location for search engines (e.g.
 * "Ceramic coating · Deerfield Beach, FL") while the large display line
 * carries the brand voice.
 *
 * `crumbs` = [{ label, to }] for intermediate levels; the current page
 * (`eyebrow`) is always last.
 */
export default function PageHero({ eyebrow, kicker, title, lead, image, crumbs = [], children, compact = false }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''}`} aria-labelledby="page-title">
      {image && (
        <div className="page-hero__media" aria-hidden="true">
          <Photo image={image} alt="" widths={HERO_WIDTHS} sizes="100vw" priority />
        </div>
      )}
      <div className="container page-hero__inner">
        <nav aria-label="Breadcrumb" className="page-hero__crumbs label">
          <ol role="list">
            <li>
              <Link to="/">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.to}>
                <Link to={c.to}>{c.label}</Link>
              </li>
            ))}
            <li aria-current="page">{eyebrow}</li>
          </ol>
        </nav>
        <h1 id="page-title" className="display h-lg page-hero__title">
          {kicker && <span className="page-hero__kicker">{kicker}</span>}
          {title}
        </h1>
        {lead && <p className="lead page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
