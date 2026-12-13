/**
 * Build-time prerendering (static site generation).
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server entry):
 *   1. Renders every route in src/seo/meta.js to HTML with React.
 *   2. Injects that page's <head> (title, description, canonical, OG, JSON-LD, preloads).
 *   3. Writes dist/<route>.html (dist/index.html for /), plus dist/404.html.
 *   4. Generates dist/sitemap.xml and dist/robots.txt.
 *
 * Result: every URL returns complete, crawlable HTML; the client then hydrates it.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routes, getRouteMeta, renderHead, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing the <!--app-head--> or <div id="root"></div> placeholder');
}

// Preload the Latin subset of the display font (hashed filename from the client build).
const assets = await fs.readdir(path.join(dist, 'assets'));
const fontFile = assets.find((f) => /^archivo-latin-wdth-normal-.*\.woff2$/.test(f));
const fontHref = fontFile ? `/assets/${fontFile}` : undefined;

// Code-split pages: link each route's CSS (avoids an unstyled flash and layout shift
// before its JS chunk loads) and modulepreload its JS (faster hydration).
const manifestPath = path.join(dist, '.vite', 'manifest.json');
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf8'));
await fs.rm(path.join(dist, '.vite'), { recursive: true, force: true }); // not needed at runtime

const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
const inEntry = new Set();
(function collect(key) {
  const chunk = manifest[key];
  if (!chunk || inEntry.has(chunk.file)) return;
  inEntry.add(chunk.file);
  chunk.css?.forEach((c) => inEntry.add(c));
  chunk.imports?.forEach(collect);
})(entryKey);

function pageModule(url) {
  if (url === '/') return null; // Home is in the entry bundle
  const pages = {
    '/services': 'Services', '/about': 'About', '/gallery': 'Gallery', '/service-area': 'ServiceAreaPage',
    '/guides': 'Guides', '/contact': 'Contact',
  };
  if (pages[url]) return `src/pages/${pages[url]}.jsx`;
  if (url.startsWith('/services/')) return 'src/pages/ServicePage.jsx';
  if (url.startsWith('/guides/')) return 'src/pages/Guide.jsx';
  return 'src/pages/NotFound.jsx';
}

function chunkTags(url) {
  const key = pageModule(url);
  if (!key) return '';
  if (!manifest[key]) throw new Error(`No manifest entry for ${key}`);
  const css = new Set();
  const js = new Set();
  (function collect(k) {
    const chunk = manifest[k];
    if (!chunk || inEntry.has(chunk.file) || js.has(chunk.file)) return;
    js.add(chunk.file);
    chunk.css?.forEach((c) => !inEntry.has(c) && css.add(c));
    chunk.imports?.forEach(collect);
  })(key);
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ].join('\n    ');
}

async function writePage(url, outFile) {
  const appHtml = await render(url);
  const head = renderHead(getRouteMeta(url), { fontHref });
  const html = template
    .replace('<!--app-head-->', head)
    // After the main stylesheet, matching the cascade order of client-side navigation.
    .replace('</head>', `  ${chunkTags(url)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  const target = path.join(dist, outFile);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, html);
}

for (const route of routes) {
  // Flat files (about.html, services/ceramic-coating.html) are served at /about etc.
  // by Netlify (pretty URLs) and Vercel (cleanUrls) without a trailing-slash redirect.
  await writePage(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
}
// Netlify and Vercel serve 404.html with a real 404 status for unknown URLs.
await writePage('/__not-found__', '404.html');

// ---- sitemap.xml ----------------------------------------------------------
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url>\n    <loc>${r === '/' ? `${SITE_URL}/` : `${SITE_URL}${r}`}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

// ---- robots.txt -----------------------------------------------------------
await fs.writeFile(
  path.join(dist, 'robots.txt'),
  `# Allow all crawlers; nothing on this site is private.\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

console.log(`✓ prerendered ${routes.length} pages + 404.html, sitemap.xml (${routes.length} URLs), robots.txt`);
