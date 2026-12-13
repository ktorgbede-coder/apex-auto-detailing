import { useEffect, useRef, useState } from 'react';
import './Reveal.css';

/**
 * Fades + lifts its content into view the first time it enters the viewport.
 * Uses IntersectionObserver (no scroll listeners) and is fully disabled for
 * users with `prefers-reduced-motion` via CSS.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    // Already on screen at mount (e.g. a lazily loaded page) → reveal right away
    // instead of waiting for the observer's first, asynchronous callback.
    const rect = el.getBoundingClientRect();
    if (!('IntersectionObserver' in window) || (rect.top < window.innerHeight && rect.bottom > 0)) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
