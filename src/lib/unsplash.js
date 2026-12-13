/**
 * Helpers for responsive images served from the Unsplash (imgix) CDN.
 * The CDN resizes, crops and converts to AVIF/WebP (`auto=format`) on the fly,
 * so every <img> ships only the pixels the current viewport needs.
 */

const BASE = 'https://images.unsplash.com/photo-';

export const DEFAULT_WIDTHS = [480, 640, 800, 1200, 1600, 2000];

/**
 * @param {object} image  An entry from src/data/images.js
 * @param {object} opts   { w, h, q } — output size & quality
 */
export function imageUrl(image, { w = 1200, h, q = 70 } = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) });
  if (h) params.set('h', String(h));
  if (image.focal) {
    // Focal-point crop lets one photo yield several distinct detail shots.
    const { x, y, zoom = 1 } = image.focal;
    params.set('crop', 'focalpoint');
    params.set('fp-x', String(x));
    params.set('fp-y', String(y));
    params.set('fp-z', String(zoom));
  }
  return `${BASE}${image.id}?${params}`;
}

/**
 * Builds a `srcset` string. Pass `ratio` (width / height) to crop every
 * candidate to the same aspect ratio.
 */
export function imageSrcSet(image, { widths = DEFAULT_WIDTHS, ratio, q } = {}) {
  return widths
    .map((w) => `${imageUrl(image, { w, h: ratio ? Math.round(w / ratio) : undefined, q })} ${w}w`)
    .join(', ');
}
