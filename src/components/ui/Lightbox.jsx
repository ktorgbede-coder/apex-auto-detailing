import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { imageSrcSet, imageUrl } from '../../lib/unsplash.js';
import './Lightbox.css';

/**
 * Image viewer built on the native <dialog> element: showModal() provides
 * a focus trap, Escape-to-close, an inert background and focus return for free.
 * Adds ←/→ navigation and closes when clicking the backdrop.
 */
export default function Lightbox({ items, index, onClose, onNavigate, categoryLabel }) {
  const dialogRef = useRef(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = (delta) => onNavigate((index + delta + items.length) % items.length);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-labelledby="lightbox-title"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      {item && (
        <div className="lightbox__inner">
          <div className="lightbox__bar">
            <p className="label" aria-live="polite">
              <span className="label--gold">{String(index + 1).padStart(2, '0')}</span> / {String(items.length).padStart(2, '0')}
            </p>
            <button type="button" className="lightbox__btn" onClick={onClose} autoFocus>
              <X size={22} strokeWidth={1.5} aria-hidden="true" />
              <span className="visually-hidden">Close image viewer</span>
            </button>
          </div>

          <figure className="lightbox__figure">
            <img
              key={item.image.id + (item.image.focal?.x ?? '')}
              className="lightbox__img"
              src={imageUrl(item.image, { w: 1600 })}
              srcSet={imageSrcSet(item.image, { widths: [800, 1200, 1600, 2200] })}
              sizes="(min-width: 80rem) 1200px, 92vw"
              alt={item.image.alt}
            />
            <figcaption className="lightbox__caption">
              <h2 id="lightbox-title">{item.title}</h2>
              <span className="label">{categoryLabel(item.category)}</span>
            </figcaption>
          </figure>

          <button type="button" className="lightbox__btn lightbox__nav lightbox__nav--prev" onClick={() => go(-1)}>
            <ChevronLeft size={26} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden">Previous image</span>
          </button>
          <button type="button" className="lightbox__btn lightbox__nav lightbox__nav--next" onClick={() => go(1)}>
            <ChevronRight size={26} strokeWidth={1.5} aria-hidden="true" />
            <span className="visually-hidden">Next image</span>
          </button>
        </div>
      )}
    </dialog>
  );
}
