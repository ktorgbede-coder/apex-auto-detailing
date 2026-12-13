import { site } from '../data/site.js';
import { imageSrcSet } from '../lib/unsplash.js';
import { HERO_WIDTHS } from './meta.js';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON for an inline <script>: escape "<" so content can never close the tag. */
export const safeJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/**
 * Renders the <head> tags for one page as an HTML string (build time only).
 * @param {object} meta      from getRouteMeta()
 * @param {object} options   { fontHref } hashed path of the primary font file
 */
export function renderHead(meta, { fontHref } = {}) {
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex
      ? '<meta name="robots" content="noindex, follow" />'
      : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    meta.canonical && `<link rel="canonical" href="${esc(meta.canonical)}" />`,

    // Open Graph / social
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    meta.canonical && `<meta property="og:url" content="${esc(meta.canonical)}" />`,
    `<meta property="og:image" content="${esc(meta.ogImage)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.ogImage)}" />`,

    // Performance: preload this page's LCP image and the primary font
    meta.preloadImage &&
      `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${esc(
        imageSrcSet(meta.preloadImage, { widths: HERO_WIDTHS }),
      )}" imagesizes="100vw" />`,
    fontHref && `<link rel="preload" as="font" type="font/woff2" href="${esc(fontHref)}" crossorigin />`,

    meta.jsonLd && `<script type="application/ld+json" data-seo>${safeJson(meta.jsonLd)}</script>`,
  ];
  return tags.filter(Boolean).join('\n    ');
}
