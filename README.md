# Apex Auto Detailing — Premium Mobile Detailing Website

A complete, production-quality marketing website for **Apex Auto Detailing**, a *fictional* premium mobile detailing studio in Deerfield Beach, Florida. It was designed and built as a UI/UX and front-end portfolio piece: a site you could hand to a real client.

> **Concept project.** Business details (phone, email, testimonials, prices) are clearly labelled placeholders or sample content. The booking form is live: submissions are delivered by email through Netlify Forms. See [How booking requests are delivered](#how-booking-requests-are-delivered).

---

## Overview

| | |
|---|---|
| **Live site** | https://apexautod3tail.netlify.app |
| **Pages** | Home · Services · Gallery · About · Contact/Booking · 404 |
| **Stack** | React 19, Vite, React Router, plain CSS (custom design tokens), Lucide icons |
| **Fonts** | Archivo (variable width axis) + JetBrains Mono, self-hosted via Fontsource |
| **Images** | Unsplash CDN with responsive `srcset`, on-the-fly AVIF/WebP |
| **Hosting** | Free static hosting (Netlify recommended; Vercel / GitHub Pages also supported) |

## Features

**Design**
- Dark, editorial "spec sheet" visual language: expanded uppercase display type, mono index labels, hairline rules and a restrained metallic-gold accent
- Token-driven design system (`src/styles/tokens.css`): color, fluid type scale, spacing, motion
- Subtle motion: scroll reveals, image zooms, a gold light sweep on primary buttons, and staggered hero entrance. All of it is disabled under `prefers-reduced-motion`

**Functionality**
- Responsive from 320px up, mobile-first
- Accessible mobile menu: focus moves into it, Escape closes it, the page behind it becomes `inert`, and it closes automatically on route change or resize
- **Before/after slider** built on a native range input (keyboard, touch and screen-reader support)
- **Filterable gallery** with an accessible lightbox (native `<dialog>`, arrow-key navigation)
- **Custom SVG service-area map** projected from real coordinates (no map library, no third-party tiles)
- **Booking form** with:
  - inline validation (on blur, then live once a field has been flagged)
  - an error summary that takes focus and links to each field
  - US phone auto-formatting, a date window from tomorrow to 12 months out, and Sundays blocked
  - service preselection via `?service=` (each "Book this service" button uses it)
  - real delivery via **Netlify Forms**, with sending, success and failure states and a spam honeypot
- Services page with a comparison table and a no-JS FAQ (`<details>`), plus a dedicated page for each service (`/services/ceramic-coating` etc.)
- Car care guides (`/guides`): ceramic coating vs. wax, paint correction, how often to detail, interior detailing benefits, why professional detailing is worth it
- A service-area page with unique, city-specific content for Deerfield Beach, Boca Raton, Pompano Beach and Fort Lauderdale

**Quality**
- Semantic HTML landmarks, skip link, breadcrumb, visible focus ring, focus management on route change
- WCAG 2.2 AA considerations: contrast ≥ 4.5:1 for all text, 44px tap targets, label-in-name, error suggestions, and no color-only signals
- SEO: every route is **prerendered to static HTML** at build time, with a unique title, description, canonical URL, Open Graph/Twitter tags and JSON-LD structured data. A generated `sitemap.xml` and `robots.txt`, and real 404 responses (see [SEO](#seo))
- Performance: hero image preloaded with `fetchpriority="high"`, every other image lazy-loaded at the right size, route-level code splitting, self-hosted fonts with `font-display: swap`

## Project structure

```
apex-auto-detailing/
├── index.html              # HTML template (<!--app-head--> is filled per page at build time)
├── public/                 # favicon, _redirects
├── vercel.json             # clean URLs for Vercel
├── scripts/
│   ├── prerender.mjs       # build step: static HTML per route, 404.html, sitemap.xml, robots.txt
│   └── seo-audit.mjs       # npm run audit:seo: checks the built pages
└── src/
    ├── main.jsx            # Browser entry: fonts, styles, router; hydrates prerendered HTML
    ├── entry-server.jsx    # Build-time render entry used by scripts/prerender.mjs
    ├── seo/                # meta.js (per-route titles, descriptions, JSON-LD) · head.js (head tags)
    ├── App.jsx             # Routes (non-home pages are lazy-loaded)
    ├── styles/             # tokens.css · base.css · layout.css · app.css
    ├── data/               # ✏️ All content lives here (edit text without touching components)
    │   ├── site.js         #   business name, phone, email, hours, nav, service areas
    │   ├── services.js     #   services, inclusions, prices, durations, per-service SEO copy & FAQs
    │   ├── guides.js       #   car care guide articles
    │   ├── faqs.js         #   general FAQ (Services page + FAQPage schema)
    │   ├── areas.js        #   city-specific service-area copy
    │   ├── content.js      #   "why us", process, testimonials, before/after
    │   ├── gallery.js      #   gallery items & categories
    │   └── images.js       #   photo library (Unsplash IDs + alt text)
    ├── lib/                # unsplash.js (srcset builder) · validation.js (form rules)
    ├── hooks/              # useScrolled
    ├── components/
    │   ├── layout/         # Header, Footer, Layout, ScrollManager
    │   ├── ui/             # Button, Photo, Reveal, SectionHeading, CompareSlider, Lightbox, ServiceMap, Logo, Seo, FaqList
    │   ├── sections/       # HomeHero, FeaturedServices, WhyApex, BeforeAfter, Testimonials, ServiceArea, BookingCta, PageHero, ServiceDetail, ProcessSteps, GuidesTeaser
    │   └── forms/          # BookingForm, Field
    └── pages/              # Home, Services, ServicePage, About, Gallery, ServiceAreaPage, Guides, Guide, Contact, NotFound
```

Each component imports its own CSS file. Shared values come from the tokens in `tokens.css`, never from hard-coded numbers.

## Run it locally

**Requirements:** [Node.js](https://nodejs.org) 20 or newer (includes npm).

```bash
cd apex-auto-detailing
npm install        # first time only
npm run dev        # → http://localhost:5173 (hot reload)
```

Other scripts:

```bash
npm run build      # client build + SSR build + prerender → dist/
npm run audit:seo  # check the built pages (titles, headings, links, JSON-LD, sitemap)
npm run preview    # serve the production build → http://localhost:4173
```

## Customizing

| To change… | Edit |
|---|---|
| Business name, phone, email, hours, service areas | `src/data/site.js` |
| Services, prices, durations, inclusions | `src/data/services.js` |
| Testimonials, "Why Apex", process steps | `src/data/content.js` |
| Gallery photos & categories | `src/data/gallery.js` |
| Colors, fonts, spacing, motion | `src/styles/tokens.css` |
| Page titles, descriptions, structured data | `src/seo/meta.js` (services and guides take theirs from `src/data`) |
| Guides, FAQs, city copy | `src/data/guides.js`, `faqs.js`, `areas.js` |

### Customizing images
Each entry in `src/data/images.js` is an Unsplash photo ID. To use another Unsplash photo, open it on unsplash.com, copy the image URL, and paste the part after `photo-` (for example `1485291571150-772bcfc10da5`) into `id`. Always write descriptive `alt` text.

To use **your own photos**, the simplest route is to host them on any image CDN that supports `?w=` resizing. Alternatively, put optimized `.webp` files in `public/images/` and change `imageUrl()` in `src/lib/unsplash.js` to return `/images/${image.id}.webp`.

> Hero images are preloaded automatically: each page's preload tag is generated from `src/seo/meta.js`.

### How booking requests are delivered
The booking form uses **[Netlify Forms](https://docs.netlify.com/forms/setup/)** (free: 100 submissions a month):

1. `index.html` contains a hidden `<form name="booking" data-netlify="true">` that lists the field names. Netlify detects it when the site deploys.
2. `BookingForm.jsx` validates the request, then POSTs it to `/` as `application/x-www-form-urlencoded` with `form-name=booking`.
3. Netlify stores the submission (**Site → Forms**) and sends an email notification.

The recipient address is set **only in the Netlify dashboard**, never in this public repository, so it can't be harvested by spam bots.

One-time Netlify setup:
1. **Site configuration → Forms → Enable form detection**, then redeploy (**Deploys → Trigger deploy → Deploy site**).
2. **Site configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**. Choose the `booking` form and enter the address that should receive requests.

Spam protection: a hidden honeypot field (`bot-field`) plus Netlify's built-in spam filtering.

When running locally (`npm run dev`), Netlify Forms isn't available, so the form shows its success screen with a "Local development: not sent" notice.

## SEO

> No website is guaranteed to rank. This setup removes technical barriers and gives search engines clear, useful content. Rankings depend on competition, reviews, links, a Google Business Profile and time.

### How pages are built
`npm run build` runs three steps:
1. `vite build` builds the browser app.
2. `vite build --ssr src/entry-server.jsx` builds a render entry for Node.
3. `scripts/prerender.mjs` renders every route in `src/seo/meta.js` to complete HTML (content, head tags, JSON-LD), links that page's CSS so it doesn't shift on load, and writes `dist/<route>.html`, `404.html` (noindex), `sitemap.xml` and `robots.txt`.

In the browser, React hydrates the existing HTML, and navigation after that is client-side. Crawlers and social previews get the full page without running JavaScript.

### Target topics and where they live
| Search intent | Main page |
|---|---|
| Car detailing / mobile car detailing Deerfield Beach FL | `/` and `/services` |
| Ceramic coating Deerfield Beach | `/services/ceramic-coating` + guide `/guides/ceramic-coating-vs-wax` |
| Paint correction Deerfield Beach | `/services/paint-correction` + guide `/guides/why-paint-correction-matters` |
| Car detailing Boca Raton / Pompano Beach / Fort Lauderdale | `/service-area` (one page with unique copy per city, not thin doorway pages) |
| Interior detailing, how often to detail, benefits of detailing | `/services/interior-detailing` and the guides |

### Structured data
Every page has one JSON-LD `@graph`: `AutomotiveBusiness` (name, phone, city-level address, hours, area served, service catalog), `WebSite`, the page itself and `BreadcrumbList`, plus `Service` + `FAQPage` on service pages, `FAQPage` on `/services`, and `Article` on guides. FAQ answers in the schema are the same text shown on the page. Specific prices (only a general `priceRange`) and reviews are deliberately **not** in the schema, because they are illustrative or sample content.

**Fictional placeholders:** the phone number (555), the email (`.example` domain) and the street-less address are placeholders, and the schema's `disambiguatingDescription` says the business is a concept. Replace them in `src/data/site.js` before using this for a real business.

### Checking it
- `npm run audit:seo` checks every built page: unique titles and descriptions and their lengths, canonical, robots, one `<h1>` with no skipped heading levels, image `alt`, broken internal links and `#anchors`, JSON-LD syntax and required fields, FAQ text visible on the page, and sitemap ↔ pages ↔ robots.txt consistency.
- Validate structured data at [Rich Results Test](https://search.google.com/test/rich-results) and [validator.schema.org](https://validator.schema.org).

### Manual steps after launch
1. Add the site to [Google Search Console](https://search.google.com/search-console) (a URL-prefix property works on `*.netlify.app`), then submit `/sitemap.xml`.
2. Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (it can import from Search Console).
3. For a real business: a custom domain (then update `site.url`), a verified Google Business Profile with the same name, address and phone (NAP) as the site, genuine customer reviews, and consistent local citations.

## Deploying for free

### Recommended: Netlify
Netlify is the simplest option. It needs no Git and gives you a free HTTPS `*.netlify.app` URL. Each route is a real HTML file (`about.html` is served at `/about`), and unknown URLs get `404.html` with a true 404 status.

**Option A: drag and drop (no Git needed, about 2 minutes)**
1. `npm run build`
2. Sign up free at [app.netlify.com](https://app.netlify.com).
3. Go to **Sites → Add new site → Deploy manually**.
4. Drag the **`dist`** folder onto the page.
5. Done. Rename the site under **Site configuration → Change site name** (e.g. `apex-auto-detailing`).

To update the site later, rebuild and drag `dist` onto **Deploys** again.

**Option B: continuous deployment from GitHub** (redeploys on every push)
1. Push the project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project → GitHub**, then pick the repo.
3. Build command: `npm run build` · Publish directory: `dist` → **Deploy**.

After deploying, update `site.url` in `src/data/site.js` (used for canonical and OG URLs) to your real address.

### Alternative: Vercel
Import the GitHub repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Vite, and `vercel.json` (`cleanUrls`) serves `/about` from `about.html`.

### Alternative: GitHub Pages
This takes more setup, because Pages serves from a sub-path:
1. In `vite.config.js` add `base: '/<repo-name>/'`.
2. In `src/main.jsx` use `<BrowserRouter basename="/<repo-name>">`.
3. Set `site.url` to the Pages URL (canonicals and the sitemap use it).
4. Deploy `dist` with the `gh-pages` package or a GitHub Actions workflow.

## Credits
- Photography: [Unsplash](https://unsplash.com) contributors (Unsplash License). These are representative images, not client vehicles.
- Icons: [Lucide](https://lucide.dev) (ISC)
- Fonts: Archivo (Omnibus-Type) and JetBrains Mono, both SIL Open Font License

## License
Code may be reused for learning and portfolio purposes. "Apex Auto Detailing" is a fictional brand.
