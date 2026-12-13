# Case Study Outline — Apex Auto Detailing

*An outline to adapt for a portfolio page, Behance/Dribbble post or interview walkthrough. Suggested visuals are in [brackets].*

---

## 1. Snapshot
- **Project:** Brand and website for a premium mobile detailing studio (concept)
- **Role:** UI/UX design, front-end development, art direction, content
- **Tools:** Figma-style planning → React, Vite, CSS, Lucide
- **Scope:** 5 pages + 404, responsive, accessible, deployable
- **Live site / repo:** *[links]*

[Hero screenshot: desktop + mobile side by side]

## 2. The business problem
- Premium detailers sell **trust and taste**: clients hand over $50k–$300k vehicles. Yet most local detailing sites look like generic car-wash templates (stock badges, clip-art icons, cluttered price grids).
- That mismatch makes it harder to charge for high-value services like paint correction and ceramic coating, because the website doesn't signal expertise.
- Mobile-first reality: most leads come from phones, often from Instagram or Google Maps, and they need to reach "book" in one or two taps.
- Local SEO matters: the business has to rank and read as clearly serving Deerfield Beach, Boca Raton, Pompano Beach and Fort Lauderdale.

## 3. Goals
| Business goal | UX goal | Success signal |
|---|---|---|
| Win higher-ticket jobs (correction, coating) | Communicate craft and process, not just price | Services page depth, time on page |
| More booking requests | One clear primary CTA on every screen; a short, forgiving form | Form starts → completions |
| Reduce "do you come to me?" calls | Make service area and mobile setup obvious | Fewer pre-booking questions |
| Build credibility fast | Before/after proof and client words near decision points | Scroll depth past the results section |

## 4. Research & insights *(describe your process)*
- Competitive scan of luxury automotive brands, dealership sites and high-end detailing and coating studios
- Common patterns: dark, photography-led layouts; restrained type; "process" storytelling
- Common failures: hidden pricing, long forms, carousels, tiny tap targets
- Persona sketch: *the enthusiast owner* (a weekend car, cares about method) and *the busy professional* (a daily luxury SUV, cares about convenience)

## 5. Design decisions
**Visual direction: "spec sheet luxury"**
- Near-black and charcoal surfaces let car paint and reflections carry the color. Metallic gold is reserved for emphasis and action. [palette swatches]
- **Archivo on its expanded width axis** for headlines evokes automotive badging. JetBrains Mono for indices and labels ("01 / Services") suggests technical precision. [type specimen]
- Hairline rules and numbered sections instead of decorative gradients or illustrated icons
- One studio photograph sets the tone: light tracing a black car's body lines puts "Perfection is in the details" into a single image

**Layout & hierarchy**
- Fluid type scale via `clamp()`. Large display headlines, then a muted lead, then a clear CTA pair
- Hero spec bar (Mobile · Correction · Coating · Coverage) answers the first four questions at a glance
- Alternating image/text rows on the Services page for scannability. A comparison table for people who decide by numbers

**Honesty as a design principle**
- Illustrative prices, sample testimonials, simulated "before" images and placeholder contacts are all **visibly labelled**
- The booking form only confirms after the server accepts the request. If sending fails, the user keeps their input and gets a phone fallback

## 6. UX considerations
- **Conversion path:** "Book" is in the header, hero, every service, and a closing CTA on every page. "Book this service" pre-fills the form via the URL
- **Form usability:** only 6 required fields, optional fields marked (not required ones), hints before errors, validation on blur rather than while typing, an error summary with jump links, phone auto-formatting, and a date picker that blocks past dates and Sundays
- **Mobile:** the hero recomposes for portrait screens (text first, then the car as a wide cinematic band) instead of cropping the car to a door. Full-screen menu with large targets
- **Accessibility (WCAG 2.2 AA):** contrast-checked palette, a single consistent focus ring, a skip link, focus moved to `<main>` on navigation, `inert` background behind the menu, a native `<dialog>` lightbox, a range-input slider, label-in-name on icon buttons, and reduced-motion support
- **Trust:** process steps, Florida-specific concerns (UV, salt air, lovebugs), a service-area map and an FAQ address objections before they become calls

[GIFs: mobile menu, before/after slider, form errors → success]

## 7. Development process
1. **Plan:** sitemap, content model, component inventory, design tokens
2. **Tokens first:** colors, type scale, spacing, motion as CSS custom properties
3. **Components:** `Button` (one API for Link, anchor and button), `Photo` (responsive srcset), `Reveal`, `SectionHeading`, `CompareSlider`, `Lightbox`, `ServiceMap`, `Field`
4. **Content as data:** all copy, services and images live in `src/data/`, so a client edit never touches a component
5. **Performance:** preloaded LCP image, CDN-resized AVIF/WebP, lazy images, route-level code splitting, self-hosted variable fonts
6. **QA:** headless-browser screenshots at desktop and mobile widths, keyboard-only pass, and a reduced-motion pass
7. **SEO pass:** prerendered every route to static HTML (React `prerenderToNodeStream` + hydration), per-page metadata and JSON-LD, a generated sitemap and robots.txt, service and guide pages built around real search intent, and an automated audit script (`npm run audit:seo`)

**Challenges worth discussing**
- *Wide car photo in a portrait viewport:* solved with a separate mobile composition instead of `object-fit` cropping
- *Honest before/after without real client photos:* a CSS "before" treatment (haze, desaturation, a swirl texture) over the same frame, clearly labelled as a simulation
- *Scroll reveals on lazily loaded routes:* the IntersectionObserver's first callback could arrive late, so elements already on screen now reveal immediately on mount
- *A map without a map library:* city positions projected from real coordinates into a small, styled SVG
- *Crawlable HTML from a React SPA:* React 19 moves large Suspense boundaries into hidden, script-revealed chunks by default, so lazy pages would have reached crawlers as a loading spinner. Setting `progressiveChunkSize` inlines them, and the build links each route's CSS to avoid layout shift
- *Local SEO without doorway pages:* one service-area page with genuinely different copy per city, instead of four near-duplicate city pages

## 8. Outcome
- A cohesive site: 5 core pages plus 6 service pages, 5 guides and a service-area page (18 indexable URLs), about 90 KB gzipped of JS on the home route, deployable free on Netlify
- *[Add Lighthouse scores after deploying: Performance / Accessibility / Best Practices / SEO]*
- A reusable system: swapping brand tokens and data files re-skins it for another local service business

## 9. Reflection & next steps
- ✅ Connected Netlify Forms: booking requests arrive by email, with sending, success and failure states and spam protection
- Send customers an automatic confirmation email (e.g. a Netlify Function and a free email API)
- Swap in real client photography and verified Google reviews
- ✅ Added LocalBusiness JSON-LD, service pages, guides and city-specific service-area content for local SEO
- Verify in Google Search Console, then track impressions and queries to decide which content to expand
- Run a usability test with 5 car owners on the booking flow
- Add analytics events for CTA clicks and form drop-off
