import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SPA navigation hygiene:
 *  - new page → jump to top and move focus to <main> so screen-reader and
 *    keyboard users start at the new content (not the old link they clicked)
 *  - URL hash → scroll to that section, waiting for lazy-loaded pages to render
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    let frame = 0;

    if (hash) {
      let attempts = 0;
      const tryScroll = () => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView({ block: 'start' });
          return;
        }
        if (attempts++ < 60) frame = requestAnimationFrame(tryScroll);
      };
      tryScroll();
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    return undefined;
  }, [pathname, hash]);

  return null;
}
