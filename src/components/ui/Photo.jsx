import { DEFAULT_WIDTHS, imageSrcSet, imageUrl } from '../../lib/unsplash.js';
import './Photo.css';

/**
 * Responsive, lazy-loaded image.
 * - `sizes` tells the browser how wide the image renders so it picks the right file.
 * - `ratio` (w / h) crops on the CDN and reserves layout space (no CLS).
 * - `priority` is for the LCP image only: eager + high fetch priority.
 */
export default function Photo({
  image,
  sizes = '100vw',
  ratio,
  widths = DEFAULT_WIDTHS,
  priority = false,
  alt,
  className = '',
  q,
}) {
  const fallbackW = widths[Math.min(1, widths.length - 1)];
  const fallbackH = ratio ? Math.round(fallbackW / ratio) : undefined;

  return (
    <img
      className={`photo ${className}`.trim()}
      src={imageUrl(image, { w: fallbackW, h: fallbackH, q })}
      srcSet={imageSrcSet(image, { widths, ratio, q })}
      sizes={sizes}
      alt={alt ?? image.alt}
      width={ratio ? fallbackW : undefined}
      height={fallbackH}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  );
}
