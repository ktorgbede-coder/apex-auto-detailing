import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../ui/Logo.jsx';
import Button from '../ui/Button.jsx';
import { navLinks, site } from '../../data/site.js';
import { useScrolled } from '../../hooks/useScrolled.js';
import './Header.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const { pathname } = useLocation();
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  // Transparent over the home hero; solid everywhere else or once scrolled.
  const solid = pathname !== '/' || scrolled || open;

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While the mobile menu is open: lock scroll, make the page behind it inert,
  // move focus into the menu, close on Escape or when resizing to desktop.
  useEffect(() => {
    if (!open) return undefined;

    const background = [document.getElementById('main'), document.querySelector('.site-footer')];
    background.forEach((el) => el && (el.inert = true));
    document.documentElement.classList.add('is-locked');
    menuRef.current?.querySelector('a')?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onBreakpoint = (event) => event.matches && setOpen(false);

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);

    return () => {
      background.forEach((el) => el && (el.inert = false));
      document.documentElement.classList.remove('is-locked');
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [open]);

  return (
    <header className="site-header" data-solid={solid} data-open={open}>
      <div className="container site-header__bar">
        <Link to="/" className="site-header__brand" aria-label={`${site.name}, home`}>
          <Logo />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <ul role="list" className="site-nav__list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="site-nav__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a href={site.phoneHref} className="site-header__phone">
            <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
            {site.phone}
          </a>
          <Button to="/contact" size="sm" arrow={false} className="site-header__cta">
            Book Now
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="menu-toggle__bars" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={menuRef} className="mobile-menu" data-open={open} inert={!open}>
        <nav aria-label="Mobile">
          <ol role="list" className="mobile-menu__list">
            <li style={{ '--i': 0 }}>
              <NavLink to="/" end className="mobile-menu__link">
                <span className="label">00</span>Home
              </NavLink>
            </li>
            {navLinks.map((link, i) => (
              <li key={link.to} style={{ '--i': i + 1 }}>
                <NavLink to={link.to} className="mobile-menu__link">
                  <span className="label">{String(i + 1).padStart(2, '0')}</span>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mobile-menu__footer">
          <Button to="/contact" block>
            Book Your Detail
          </Button>
          <ul role="list" className="mobile-menu__contact">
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
              <span>{site.location} &amp; surrounding areas</span>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
