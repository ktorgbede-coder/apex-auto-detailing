/**
 * Static SEO audit of the prerendered build (run `npm run build` first).
 *   npm run audit:seo
 *
 * Checks every HTML file in dist/ for: unique titles & descriptions, sensible lengths,
 * canonical URLs, robots directives, one <h1>, no skipped heading levels, image alt
 * attributes, broken internal links and #anchors, valid JSON-LD, and that the sitemap
 * and robots.txt agree with the pages on disk. Exits non-zero on errors.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return m ? decode(m[1]) : null;
};

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = await walk(dist);
const pages = new Map(); // url path -> { html, ids }
for (const file of files) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  const url = rel === 'index.html' ? '/' : rel === '404.html' ? '/404' : '/' + rel.replace(/(\/index)?\.html$/, '');
  const html = await fs.readFile(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  pages.set(url, { html, ids });
}

const titles = new Map();
const descriptions = new Map();
const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const siteUrl = sitemap.match(/<loc>(https?:\/\/[^<]+?)\/<\/loc>/)?.[1];
if (!siteUrl) err('sitemap.xml', 'no homepage <loc> found');

for (const [url, { html, ids }] of pages) {
  const isNotFound = url === '/404';
  const head = html.slice(0, html.indexOf('</head>'));

  // Title & description
  const title = decode(head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = attr(head.match(/<meta name="description"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  if (!title) err(url, 'missing <title>');
  else if (title.length > 65) warn(url, `title is ${title.length} chars (may truncate in results): "${title}"`);
  if (!desc) err(url, 'missing meta description');
  else if (desc.length < 70 || desc.length > 160) warn(url, `description is ${desc.length} chars`);
  if ((head.match(/<title>/g) || []).length > 1) err(url, 'more than one <title>');
  if ((head.match(/<meta name="description"/g) || []).length > 1) err(url, 'more than one meta description');
  if (!isNotFound) {
    if (titles.has(title)) err(url, `duplicate title with ${titles.get(title)}`);
    if (descriptions.has(desc)) err(url, `duplicate description with ${descriptions.get(desc)}`);
    titles.set(title, url);
    descriptions.set(desc, url);
  }

  // Robots & canonical
  const robots = attr(head.match(/<meta name="robots"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  const canonical = attr(head.match(/<link rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
  if (isNotFound) {
    if (!robots.includes('noindex')) err(url, '404 page must be noindex');
  } else {
    if (robots.includes('noindex')) err(url, 'indexable page is marked noindex');
    const expected = url === '/' ? `${siteUrl}/` : `${siteUrl}${url}`;
    if (canonical !== expected) err(url, `canonical is "${canonical}", expected "${expected}"`);
    if (!sitemap.includes(`<loc>${expected}</loc>`)) err(url, 'page is missing from sitemap.xml');
  }
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image', 'og:type']) {
    if (!isNotFound && !head.includes(`property="${p}"`)) err(url, `missing ${p}`);
  }
  if (!/<html[^>]+lang="en"/.test(html)) err(url, 'missing <html lang>');

  // Headings
  const body = html.slice(html.indexOf('<div id="root">'));
  const headings = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
  const h1s = headings.filter((h) => h === 1).length;
  if (h1s !== 1) err(url, `${h1s} <h1> elements (expected 1)`);
  if (headings[0] !== 1) err(url, `first heading is h${headings[0]}, not h1`);
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] > headings[i - 1] + 1) err(url, `heading level skips h${headings[i - 1]} → h${headings[i]}`);
  }

  // Images
  for (const [tag] of body.matchAll(/<img\b[^>]*>/g)) {
    if (attr(tag, 'alt') === null) err(url, `<img> without alt: ${attr(tag, 'src')?.slice(0, 80)}`);
  }

  // Internal links & anchors
  for (const [tag] of body.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(tag, 'href');
    if (href === null) continue;
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      if (href.startsWith(siteUrl)) warn(url, `absolute link to own site: ${href}`);
      continue;
    }
    const [p, hash] = href.split('#');
    const target = p === '' ? url : p.split('?')[0].replace(/\/$/, '') || '/';
    if (!pages.has(target) || (target === '/404' && url !== '/404')) {
      err(url, `broken internal link: ${href}`);
      continue;
    }
    if (hash && !pages.get(target).ids.has(hash)) err(url, `link to missing anchor: ${href}`);
    if (p.length > 1 && p.endsWith('/')) warn(url, `trailing-slash link (redirects): ${href}`);
  }

  // JSON-LD
  const blocks = [...head.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (!isNotFound && blocks.length === 0) err(url, 'no JSON-LD');
  for (const [, json] of blocks) {
    let data;
    try {
      data = JSON.parse(json);
    } catch (e) {
      err(url, `JSON-LD does not parse: ${e.message}`);
      continue;
    }
    if (data['@context'] !== 'https://schema.org') err(url, 'JSON-LD @context is not https://schema.org');
    const nodes = data['@graph'] ?? [data];
    const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean));
    for (const n of nodes) {
      if (!n['@type']) err(url, 'JSON-LD node without @type');
      const t = [].concat(n['@type']);
      if (t.includes('FAQPage') && !n.mainEntity?.every((q) => q.name && q.acceptedAnswer?.text))
        err(url, 'FAQPage has a question without name/acceptedAnswer');
      if (t.includes('BreadcrumbList') && !n.itemListElement?.every((li, i) => li.position === i + 1 && li.name))
        err(url, 'BreadcrumbList items invalid');
      if (t.includes('Article') && !(n.headline && n.datePublished && n.image)) err(url, 'Article missing headline/datePublished/image');
      if (t.includes('AutomotiveBusiness') && !(n.name && n.address && n.telephone && n.url)) err(url, 'LocalBusiness missing name/address/telephone/url');
      // Visible FAQ answers must match the structured data (Google requires FAQ content to be on the page).
      if (t.includes('FAQPage')) {
        for (const q of n.mainEntity ?? []) {
          const plain = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ');
          if (!plain(body).includes(q.name)) err(url, `FAQ question not visible on page: "${q.name}"`);
        }
      }
    }
    // @id references inside this page's graph should resolve
    for (const [, ref] of json.matchAll(/\{"@id":"([^"]+)"\}/g)) {
      if (!ids.has(ref)) warn(url, `JSON-LD reference not defined in this graph: ${ref}`);
    }
  }
}

// Sitemap ↔ pages
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = loc.slice(siteUrl.length).replace(/\/$/, '') || '/';
  if (!pages.has(p)) err('sitemap.xml', `URL has no page: ${loc}`);
}
const robots = await fs.readFile(path.join(dist, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) err('robots.txt', 'missing Sitemap line');
if (/Disallow:\s*\/\s*$/m.test(robots)) err('robots.txt', 'blocks the whole site');

console.log(`Audited ${pages.size} HTML files.`);
for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
console.log(`${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
