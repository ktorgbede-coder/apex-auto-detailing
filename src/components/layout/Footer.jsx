import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import { navLinks, serviceAreas, site } from '../../data/site.js';
import { services } from '../../data/services.js';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" aria-label={`${site.name}, home`} className="site-footer__logo">
              <Logo />
            </Link>
            <p className="muted">
              Premium mobile detailing, paint correction and ceramic coating, based in Deerfield Beach and serving
              South Florida.
            </p>
          </div>

          <nav className="site-footer__col" aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="label label--gold">
              Explore
            </h2>
            <ul role="list">
              <li>
                <Link to="/">Home</Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
              <li>
                <Link to="/service-area">Service area</Link>
              </li>
            </ul>
          </nav>

          <nav className="site-footer__col" aria-labelledby="footer-services">
            <h2 id="footer-services" className="label label--gold">
              Services
            </h2>
            <ul role="list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h2 className="label label--gold">Contact</h2>
            <ul role="list" className="site-footer__contact">
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{site.location}</span>
              </li>
            </ul>
            <dl className="site-footer__hours">
              {site.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <p className="site-footer__areas">
          <Link to="/service-area" className="label site-footer__areas-link">Service area</Link>
          {[...serviceAreas.primary, ...serviceAreas.surrounding.slice(0, 5)].join(' · ')}
        </p>

        <div className="site-footer__bottom">
          <p>
            © <span suppressHydrationWarning>{year}</span> {site.name}. Concept website for portfolio use. Business details are placeholders. Photography
            via{' '}
            <a href="https://unsplash.com" target="_blank" rel="noreferrer">
              Unsplash
            </a>
            .
          </p>
          <a href="#main" className="site-footer__top-link" onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0 });
            document.querySelector('.site-header__brand')?.focus({ preventScroll: true });
          }}>
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
