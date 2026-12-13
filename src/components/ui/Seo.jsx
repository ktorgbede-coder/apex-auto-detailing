import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '../../data/site.js';

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta');
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    el.setAttribute(key, name);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Per-page <title>, description, canonical and Open Graph tags.
 * index.html ships sensible defaults for crawlers that don't run JS;
 * this updates them on every client-side navigation.
 */
export default function Seo({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Premium Mobile Detailing in ${site.location}`;
    document.title = fullTitle;
    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
    }
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:url"]', 'content', `${site.url}${pathname}`);
    setMeta('link[rel="canonical"]', 'href', `${site.url}${pathname}`);
  }, [title, description, pathname]);

  return null;
}
