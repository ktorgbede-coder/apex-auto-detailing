import { Link } from 'react-router-dom';
import Photo from '../ui/Photo.jsx';
import './PageHero.css';

/** Banner for inner pages: breadcrumb, H1, lead, optional background photo. */
export default function PageHero({ eyebrow, title, lead, image, children, compact = false }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''}`} aria-labelledby="page-title">
      {image && (
        <div className="page-hero__media" aria-hidden="true">
          <Photo image={image} alt="" widths={[800, 1400, 2000]} sizes="100vw" priority />
        </div>
      )}
      <div className="container page-hero__inner">
        <nav aria-label="Breadcrumb" className="page-hero__crumbs label">
          <ol role="list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-current="page">{eyebrow}</li>
          </ol>
        </nav>
        <h1 id="page-title" className="display h-lg page-hero__title">
          {title}
        </h1>
        {lead && <p className="lead page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
