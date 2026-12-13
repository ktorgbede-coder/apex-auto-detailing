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
- Services page with a comparison table and a no-JS FAQ (`<details>`)

**Quality**
- Semantic HTML landmarks, skip link, breadcrumb, visible focus ring, focus management on route change
- WCAG 2.2 AA considerations: contrast ≥ 4.5:1 for all text, 44px tap targets, label-in-name, error suggestions, and no color-only signals
- Per-page titles, meta descriptions, canonical and Open Graph tags
- Performance: hero image preloaded with `fetchpriority="high"`, every other image lazy-loaded at the right size, route-level code splitting, self-hosted fonts with `font-display: swap`

## Project structure

```
apex-auto-detailing/
├── index.html              # Default SEO tags, hero image preload
├── public/                 # favicon, _redirects (Netlify SPA routing), robots.txt
├── vercel.json             # SPA rewrites for Vercel
└── src/
    ├── main.jsx            # Entry: fonts, global styles, router
    ├── App.jsx             # Routes (non-home pages are lazy-loaded)
    ├── styles/             # tokens.css · base.css · layout.css · app.css
    ├── data/               # ✏️ All content lives here (edit text without touching components)
    │   ├── site.js         #   business name, phone, email, hours, nav, service areas
    │   ├── services.js     #   services, inclusions, prices, durations
    │   ├── content.js      #   "why us", process, testimonials, before/after
    │   ├── gallery.js      #   gallery items & categories
    │   └── images.js       #   photo library (Unsplash IDs + alt text)
    ├── lib/                # unsplash.js (srcset builder) · validation.js (form rules)
    ├── hooks/              # useScrolled
    ├── components/
    │   ├── layout/         # Header, Footer, Layout, ScrollManager
    │   ├── ui/             # Button, Photo, Reveal, SectionHeading, CompareSlider, Lightbox, ServiceMap, Logo, Seo
    │   ├── sections/       # HomeHero, FeaturedServices, WhyApex, BeforeAfter, Testimonials, ServiceArea, BookingCta, PageHero, ServiceDetail, ProcessSteps
    │   └── forms/          # BookingForm, Field
    └── pages/              # Home, Services, About, Gallery, Contact, NotFound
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
npm run build      # production build → dist/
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
| Default SEO / social preview | `index.html`, plus each page's `<Seo>` |

### Customizing images
Each entry in `src/data/images.js` is an Unsplash photo ID. To use another Unsplash photo, open it on unsplash.com, copy the image URL, and paste the part after `photo-` (for example `1485291571150-772bcfc10da5`) into `id`. Always write descriptive `alt` text.

To use **your own photos**, the simplest route is to host them on any image CDN that supports `?w=` resizing. Alternatively, put optimized `.webp` files in `public/images/` and change `imageUrl()` in `src/lib/unsplash.js` to return `/images/${image.id}.webp`.

> If you change the hero photo, update the `<link rel="preload">` in `index.html` to match.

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

## Deploying for free

### Recommended: Netlify
Netlify is the simplest option for a Vite SPA. It needs no Git, gives you a free HTTPS `*.netlify.app` URL, and `public/_redirects` already makes deep links like `/services` work.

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
Import the GitHub repo at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Vite, and `vercel.json` handles SPA routing.

### Alternative: GitHub Pages
This takes more setup, because Pages serves from a sub-path and has no SPA rewrites:
1. In `vite.config.js` add `base: '/<repo-name>/'`.
2. In `src/main.jsx` use `<BrowserRouter basename="/<repo-name>">`.
3. Copy `dist/index.html` to `dist/404.html` after each build so deep links resolve.
4. Deploy `dist` with the `gh-pages` package or a GitHub Actions workflow.

## Credits
- Photography: [Unsplash](https://unsplash.com) contributors (Unsplash License). These are representative images, not client vehicles.
- Icons: [Lucide](https://lucide.dev) (ISC)
- Fonts: Archivo (Omnibus-Type) and JetBrains Mono, both SIL Open Font License

## License
Code may be reused for learning and portfolio purposes. "Apex Auto Detailing" is a fictional brand.
