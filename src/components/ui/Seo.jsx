import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMeta } from '../../seo/meta.js';

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (value == null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key, name) => () => {
  const el = document.createElement('meta');
  el.setAttribute(key, name);
  return el;
};

/**
 * Keeps <head> in sync during client-side navigation.
 * Every page is prerendered with correct tags (see scripts/prerender.mjs), so
 * crawlers never depend on this. It keeps titles, canonicals and social tags
 * accurate as users move between pages without a full reload.
 */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const m = getRouteMeta(pathname);
    document.title = m.title;
    setTag('meta[name="description"]', meta('name', 'description'), 'content', m.description);
    setTag('meta[name="robots"]', meta('name', 'robots'), 'content', m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', m.canonical);
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', m.title);
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', m.description);
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', m.canonical);
    setTag('meta[property="og:image"]', meta('property', 'og:image'), 'content', m.ogImage);
    setTag('meta[property="og:type"]', meta('property', 'og:type'), 'content', m.ogType);

    let ld = document.head.querySelector('script[data-seo]');
    if (m.jsonLd) {
      if (!ld) {
        ld = Object.assign(document.createElement('script'), { type: 'application/ld+json' });
        ld.setAttribute('data-seo', '');
        document.head.appendChild(ld);
      }
      ld.textContent = JSON.stringify(m.jsonLd);
    } else {
      ld?.remove();
    }
  }, [pathname]);

  return null;
}
