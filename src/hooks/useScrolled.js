import { useEffect, useState } from 'react';

/** True once the page has scrolled past `threshold` px. rAF-throttled, passive listener. */
export function useScrolled(threshold = 24) {
  // Always start false so the prerendered HTML and first client render match;
  // the effect below corrects it immediately after hydration.
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > threshold));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return scrolled;
}
