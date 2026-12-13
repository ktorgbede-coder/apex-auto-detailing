/**
 * SEO single source of truth.
 *
 * `getRouteMeta(pathname)` returns everything a page needs in <head>: title,
 * description, canonical, Open Graph image, preload hints and JSON-LD.
 * It is used by:
 *   - scripts/prerender.mjs: bakes the tags into each page's static HTML
 *   - <Seo />: keeps <head> in sync during client-side navigation
 */
import { site, serviceAreas } from '../data/site.js';
import { services, getService } from '../data/services.js';
import { guides, getGuide, GUIDES_PUBLISHED } from '../data/guides.js';
import { generalFaqs } from '../data/faqs.js';
import { images } from '../data/images.js';
import { imageUrl } from '../lib/unsplash.js';

export const SITE_URL = site.url.replace(/\/$/, '');

/** Every indexable URL on the site (used for prerendering and the sitemap). */
export const routes = [
  '/',
  '/services',
  ...services.map((s) => `/services/${s.slug}`),
  '/gallery',
  '/about',
  '/service-area',
  '/guides',
  ...guides.map((g) => `/guides/${g.slug}`),
  '/contact',
];

/** Each page's LCP hero image. Preloaded per page, never globally. */
export const HERO_WIDTHS = [800, 1400, 2000];

const abs = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
const ogImage = (image) => imageUrl(image, { w: 1200, h: 630, q: 75 });

/* ---- JSON-LD builders --------------------------------------------------- */

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function businessSchema() {
  return {
    '@type': 'AutomotiveBusiness',
    '@id': BUSINESS_ID,
    name: site.name,
    description:
      'Mobile car detailing, paint correction and ceramic coating serving Deerfield Beach, Boca Raton, Pompano Beach and Fort Lauderdale, Florida.',
    // Clearly identifies the placeholder data (555-01xx number, .example email).
    disambiguatingDescription:
      'Fictional business created for a design portfolio. Phone number and email are non-working placeholders.',
    url: abs('/'),
    telephone: '+1-555-555-0100',
    email: site.email,
    image: ogImage(images.heroSedan),
    logo: `${SITE_URL}/favicon.svg`,
    priceRange: site.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [...serviceAreas.primary, ...serviceAreas.surrounding].map((city) => ({
      '@type': 'City',
      name: `${city}, FL`,
    })),
    openingHoursSpecification: site.hours
      .filter((h) => h.schema)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.schema.days,
        opens: h.schema.opens,
        closes: h.schema.closes,
      })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Detailing services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}`) },
      })),
    },
  };
}

const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: abs('/'),
  name: site.name,
  publisher: { '@id': BUSINESS_ID },
  inLanguage: 'en-US',
});

const pageSchema = (type, path, title, description) => ({
  '@type': type,
  '@id': `${abs(path)}#webpage`,
  url: abs(path),
  name: title,
  description,
  isPartOf: { '@id': WEBSITE_ID },
  about: { '@id': BUSINESS_ID },
  inLanguage: 'en-US',
});

const breadcrumbSchema = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

// WebSite is included on every page so each graph's isPartOf reference resolves.
const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': [websiteSchema(), ...nodes.filter(Boolean)] });

/* ---- Route metadata ----------------------------------------------------- */

const HOME = { name: 'Home', path: '/' };

const STATIC = {
  '/': {
    title: 'Mobile Car Detailing Deerfield Beach FL | Apex Auto Detailing',
    description:
      'Premium mobile car detailing, paint correction and ceramic coating in Deerfield Beach, FL. We come to you in Boca Raton, Pompano Beach and Fort Lauderdale.',
    image: images.heroSedan,
    type: 'WebPage',
  },
  '/services': {
    title: 'Car Detailing Services & Prices | Apex Auto Detailing',
    description:
      'Exterior and interior detailing, paint correction, ceramic coating and maintenance plans in Deerfield Beach, FL. See what’s included and starting prices.',
    image: images.amgGtR,
    type: 'CollectionPage',
    crumb: 'Services',
  },
  '/gallery': {
    title: 'Car Detailing Gallery: Correction & Ceramic Coating | Apex',
    description:
      'Browse luxury vehicles, paint correction, ceramic coating and interior detailing work, plus before-and-after comparisons from a South Florida detailing studio.',
    image: images.lamboBlack,
    type: 'CollectionPage',
    crumb: 'Gallery',
  },
  '/about': {
    title: 'About Apex Auto Detailing | Deerfield Beach Mobile Detailers',
    description:
      'Meet Apex Auto Detailing, a Deerfield Beach mobile detailing studio built by car enthusiasts around precision, paint-safe methods and honest advice.',
    image: images.rollsPalms,
    type: 'AboutPage',
    crumb: 'About',
  },
  '/service-area': {
    title: 'Car Detailing in Boca Raton, Pompano Beach & Fort Lauderdale',
    description:
      'Mobile car detailing across South Florida: Deerfield Beach, Boca Raton, Pompano Beach, Fort Lauderdale and nearby communities. See how we work in your city.',
    image: images.bmwPalms,
    type: 'WebPage',
    crumb: 'Service area',
  },
  '/guides': {
    title: 'Car Care & Detailing Guides | Apex Auto Detailing',
    description:
      'Practical car care guides for South Florida drivers: ceramic coating vs. wax, paint correction, interior detailing and how often to detail your car.',
    image: images.headlightMacro,
    type: 'CollectionPage',
    crumb: 'Guides',
  },
  '/contact': {
    title: 'Book Mobile Car Detailing in Deerfield Beach | Apex',
    description:
      'Request a mobile car detailing appointment in Deerfield Beach, Boca Raton, Pompano Beach or Fort Lauderdale. Choose a service and preferred date online.',
    image: images.heroSedan,
    type: 'ContactPage',
    noPreload: true, // compact hero without a photo
    crumb: 'Book a detail',
  },
};

const NOT_FOUND = {
  title: 'Page Not Found | Apex Auto Detailing',
  description: 'The page you were looking for could not be found. Browse our detailing services or book a mobile detail.',
  image: images.heroSedan,
  noindex: true,
};

/** Normalizes "/services/" → "/services". */
export const normalizePath = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/');

export function getRouteMeta(rawPath) {
  const path = normalizePath(rawPath);

  // Home
  if (path === '/') {
    const m = STATIC['/'];
    return finalize(path, m, graph(businessSchema(), pageSchema('WebPage', path, m.title, m.description)));
  }

  // Static pages
  if (STATIC[path]) {
    const m = STATIC[path];
    const crumbs = [HOME, { name: m.crumb, path }];
    const extra = path === '/services' ? faqSchema(generalFaqs) : null;
    return finalize(
      path,
      m,
      graph(businessSchema(), pageSchema(m.type, path, m.title, m.description), breadcrumbSchema(crumbs), extra),
    );
  }

  // Service pages
  const serviceMatch = path.match(/^\/services\/([\w-]+)$/);
  if (serviceMatch && getService(serviceMatch[1])) {
    const s = getService(serviceMatch[1]);
    const m = { title: s.seoTitle, description: s.seoDescription, image: s.image };
    const crumbs = [HOME, { name: 'Services', path: '/services' }, { name: s.name, path }];
    const service = {
      '@type': 'Service',
      '@id': `${abs(path)}#service`,
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url: abs(path),
      image: ogImage(s.image),
      provider: { '@id': BUSINESS_ID },
      areaServed: serviceAreas.primary.map((city) => ({ '@type': 'City', name: `${city}, FL` })),
    };
    return finalize(
      path,
      m,
      graph(businessSchema(), pageSchema('WebPage', path, m.title, m.description), service, breadcrumbSchema(crumbs), faqSchema(s.faqs)),
    );
  }

  // Guide articles
  const guideMatch = path.match(/^\/guides\/([\w-]+)$/);
  if (guideMatch && getGuide(guideMatch[1])) {
    const g = getGuide(guideMatch[1]);
    const m = { title: g.seoTitle, description: g.description, image: g.image, ogType: 'article' };
    const crumbs = [HOME, { name: 'Guides', path: '/guides' }, { name: g.title, path }];
    const article = {
      '@type': 'Article',
      '@id': `${abs(path)}#article`,
      headline: g.title,
      description: g.description,
      image: ogImage(g.image),
      datePublished: GUIDES_PUBLISHED,
      dateModified: GUIDES_PUBLISHED,
      author: { '@id': BUSINESS_ID },
      publisher: { '@id': BUSINESS_ID },
      mainEntityOfPage: abs(path),
      inLanguage: 'en-US',
    };
    return finalize(path, m, graph(businessSchema(), article, breadcrumbSchema(crumbs)));
  }

  return finalize(path, NOT_FOUND, null);
}

function finalize(path, m, jsonLd) {
  return {
    path,
    title: m.title,
    description: m.description,
    canonical: m.noindex ? null : abs(path),
    ogType: m.ogType ?? 'website',
    ogImage: ogImage(m.image),
    preloadImage: m.noPreload || m.noindex ? null : m.image,
    noindex: Boolean(m.noindex),
    jsonLd,
  };
}
