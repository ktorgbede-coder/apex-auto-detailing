import { Armchair, CalendarSync, Car, Disc3, Droplets, ShieldCheck } from 'lucide-react';
import { images } from './images.js';

/**
 * Service catalogue: drives the Services overview, each /services/:slug page,
 * the booking form's service list, and the structured data (JSON-LD).
 *
 * Prices are ILLUSTRATIVE starting points for a concept site, not real quotes.
 * The UI labels them as such everywhere they appear, and they are deliberately
 * left out of the structured data.
 */

export const PRICING_NOTE =
  'Illustrative starting prices for sedans and coupes. Final quotes depend on vehicle size and condition.';

export const services = [
  {
    slug: 'exterior-detailing',
    name: 'Exterior Detail',
    icon: Droplets,
    image: images.handWash,
    seoTitle: 'Exterior Car Detailing in Deerfield Beach, FL | Apex',
    seoDescription:
      'Mobile exterior car detailing in Deerfield Beach, FL: two-bucket hand wash, clay bar decontamination, wheel cleaning and paint sealant at your home or office.',
    headline: ['Exterior detailing,', 'done by hand.'],
    summary: 'A meticulous hand wash, full decontamination, and durable protection.',
    description:
      'More than a wash. We lift bonded contamination from the paint, deep-clean wheels and tires, and seal everything so it stays glossy through the Florida sun.',
    body: [
      'South Florida is hard on paint. Salt air drifts inland from the beach, sprinklers leave hard-water spots, and summer brings lovebugs whose remains etch clear coat if they are left to bake. A quick tunnel wash removes the loose dirt but leaves the bonded contamination behind, and its brushes often add fine scratches of their own.',
      'Our exterior detail is a hand process from start to finish. We pre-soak the car with pH-neutral foam to loosen grit before anything touches the paint, wash with the two-bucket method, then remove iron fallout and tar chemically and finish with a clay bar so the surface is smooth to the touch. A hand-applied sealant adds gloss and roughly three months of protection. We bring our own water and power to driveways and office lots across Deerfield Beach, Boca Raton and nearby cities.',
    ],
    idealFor: [
      'Regular upkeep between more intensive services',
      'Removing lovebug, salt and hard-water residue',
      'Preparing a car for sale or a special event',
    ],
    includes: [
      'pH-neutral foam pre-wash and two-bucket hand wash',
      'Wheel faces, barrels and tires deep cleaned',
      'Iron fallout and tar removal',
      'Clay bar decontamination',
      'Hand-applied paint sealant (≈ 3 months)',
      'Streak-free glass, dressed tires and trim',
    ],
    faqs: [
      {
        q: 'Will an exterior detail remove scratches and swirl marks?',
        a: 'It removes contamination and adds gloss, which can make light marks less noticeable, but it does not level the clear coat. Removing swirls and scratches is what paint correction is for.',
      },
      {
        q: 'How long does the paint sealant last?',
        a: 'Around three months in typical South Florida conditions. Frequent automatic car washes, strong degreasers and heavy sun exposure shorten that.',
      },
    ],
    guide: 'benefits-of-professional-car-detailing',
    priceFrom: 149,
    duration: '2–3 hours',
    featured: true,
  },
  {
    slug: 'interior-detailing',
    name: 'Interior Detail',
    icon: Armchair,
    image: images.cabin,
    seoTitle: 'Interior Car Detailing in Deerfield Beach, FL | Apex',
    seoDescription:
      'Interior car detailing in Deerfield Beach and Boca Raton: steam cleaning, carpet extraction, leather conditioning, odor removal and UV protection.',
    headline: ['A cabin that feels', 'brand new.'],
    summary: 'A deep reset for every surface you touch, sit on and breathe in.',
    description:
      'Steam, extraction and careful hand work bring the cabin back to showroom condition, with UV protection to keep dashboards and leather from fading.',
    body: [
      'You spend far more time looking at your car’s interior than its paint. In Florida that interior also lives with heat, humidity and strong sun through the glass, which dries out leather, fades dashboards and encourages musty odors to develop in carpets and vents.',
      'Our interior detail combines steam, hot-water extraction and hand work with soft brushes, so we can clean deeply without soaking electronics or scratching gloss-black trim and screens. Leather is cleaned with a dedicated cleaner and conditioned, and plastics get a non-greasy UV protectant that leaves a factory finish rather than a shine.',
    ],
    idealFor: [
      'Family cars, rideshare vehicles and pet owners',
      'Removing stains, sand and lingering odors',
      'Protecting leather and dashboards from sun damage',
    ],
    includes: [
      'Full vacuum, including trunk and crevices',
      'Steam cleaning of vents, consoles and cupholders',
      'Hot-water extraction of carpets and mats',
      'Leather cleaning and conditioning',
      'Non-greasy UV protectant on dash and trim',
      'Odor neutralization and interior glass',
    ],
    faqs: [
      {
        q: 'Can you remove pet hair and odors?',
        a: 'Yes. Pet hair removal and odor neutralization are part of every interior detail. Heavy pet hair or smoke odor can add time, so please mention it when you book.',
      },
      {
        q: 'Is it safe for leather, touchscreens and piano-black trim?',
        a: 'Yes. We use leather-specific cleaners, screen-safe products and fresh microfiber, and we avoid harsh all-purpose chemicals that can dry out or haze delicate surfaces.',
      },
    ],
    guide: 'interior-detailing-benefits',
    priceFrom: 179,
    duration: '2.5–4 hours',
    featured: true,
  },
  {
    slug: 'full-detailing',
    name: 'Full Interior & Exterior',
    icon: Car,
    image: images.amgGtR,
    seoTitle: 'Full Car Detailing in Deerfield Beach & Boca Raton | Apex',
    seoDescription:
      'Full interior and exterior car detailing in Deerfield Beach, Boca Raton and Fort Lauderdale. Our most complete mobile detail, inspected under LED lighting.',
    headline: ['The complete detail,', 'inside and out.'],
    summary: 'The complete treatment, inside and out, in a single visit.',
    description:
      'Our most requested package combines the full exterior and interior details with the finishing touches that make a car feel brand new.',
    body: [
      'If the car hasn’t been properly detailed in six months or more, this is usually the right place to start. It combines everything in our exterior and interior details into one visit, which is faster and better value than booking them separately.',
      'We finish the areas that most washes skip, such as door jambs, the fuel door and, on request, a careful engine bay wipe-down. Then we inspect the whole car under LED lighting before handing back the keys. Many clients book a full detail seasonally and keep the car up with a maintenance plan in between.',
    ],
    idealFor: [
      'A first detail or a seasonal reset',
      'Newly purchased used vehicles',
      'Preparing a car for sale or lease return',
    ],
    includes: [
      'Everything in the Exterior Detail',
      'Everything in the Interior Detail',
      'Door jambs and fuel door cleaned',
      'Engine bay wipe-down (on request)',
      'Final inspection under LED lighting',
    ],
    faqs: [
      {
        q: 'Is a full detail better value than booking interior and exterior separately?',
        a: 'Yes. Combining them in one visit saves setup time, and the package price reflects that. It also means the whole car is finished to the same standard on the same day.',
      },
      {
        q: 'How often should I book a full detail?',
        a: 'For most daily drivers in South Florida, every three to six months, with regular maintenance washes in between. Our guide on detailing frequency explains how to choose.',
      },
    ],
    guide: 'how-often-should-you-detail-your-car',
    priceFrom: 299,
    duration: '4–6 hours',
    featured: true,
    popular: true,
  },
  {
    slug: 'paint-correction',
    name: 'Paint Correction',
    icon: Disc3,
    image: images.amgStripe,
    seoTitle: 'Paint Correction in Deerfield Beach, FL | Apex Auto Detailing',
    seoDescription:
      'Professional paint correction in Deerfield Beach, FL. Machine polishing removes swirl marks, light scratches, water spots and oxidation with paint-safe methods.',
    headline: ['Paint correction that', 'restores depth.'],
    summary: 'Machine polishing that removes swirls and restores true depth.',
    description:
      'We measure, test and machine-polish the clear coat to remove swirl marks, light scratches, water spots and oxidation, from a one-step enhancement up to multi-stage correction.',
    body: [
      'Swirl marks, the fine circular scratches you see in direct sun, come mostly from improper washing and automatic car washes. Florida adds hard-water etching and UV oxidation. Wax and glazes can hide these defects for a few weeks, but paint correction removes them by carefully leveling a microscopic layer of clear coat.',
      'Every correction starts with paint depth readings and a test section, so we use the least aggressive method that achieves the result. A one-step enhancement removes most light defects and dramatically improves gloss. Multi-stage correction goes further on heavily swirled or dark-colored paint. Correction is also the essential first step before a ceramic coating, because a coating locks in whatever condition the paint is in.',
    ],
    idealFor: [
      'Dark paint showing swirls in direct sunlight',
      'Dull, oxidized or water-spotted finishes',
      'Preparing paint before a ceramic coating',
    ],
    includes: [
      'Paint depth readings and inspection',
      'Full wash plus chemical and mechanical decontamination',
      'Taping of trim, badges and sensitive edges',
      'One-step or multi-stage machine polishing',
      'Panel wipe to reveal true results',
      'Sealant or coating-ready finish',
    ],
    faqs: [
      {
        q: 'Can paint correction remove every scratch?',
        a: 'No. It removes defects within the clear coat. If you can catch a scratch with your fingernail, it may go deeper than the clear coat. We can often improve how it looks, but touch-up or refinishing may be needed to remove it fully.',
      },
      {
        q: 'Is paint correction safe for my clear coat?',
        a: 'Yes, when it is measured. We take paint depth readings before polishing and always choose the least aggressive method that gets the result, so clear coat is removed only where it has to be.',
      },
    ],
    guide: 'why-paint-correction-matters',
    priceFrom: 549,
    duration: '1–2 days',
    featured: false,
  },
  {
    slug: 'ceramic-coating',
    name: 'Ceramic Coating',
    icon: ShieldCheck,
    image: images.porscheSunset,
    seoTitle: 'Ceramic Coating in Deerfield Beach, FL | Apex Auto Detailing',
    seoDescription:
      'Professional ceramic coating in Deerfield Beach, FL, with paint correction prep included. Long-lasting gloss and UV protection for South Florida conditions.',
    headline: ['Ceramic coating,', 'built for Florida.'],
    summary: 'Long-term gloss and protection engineered for South Florida.',
    description:
      'A professional-grade ceramic coating bonds to your clear coat for lasting gloss, strong water beading and easier cleaning through UV, salt air and lovebug season.',
    body: [
      'A ceramic coating is a liquid layer that cures into a hard, glossy film bonded to your clear coat. Unlike wax, which sits on the surface and wears away in weeks, a professional coating is designed to last for years with the right maintenance. It makes dirt, bug residue and water spots far easier to remove, and it adds UV resistance that matters in the South Florida sun.',
      'Results depend on preparation, so every coating we install begins with an enhancement polish to remove defects before they are sealed in. We coat the paint, wheel faces and glass, allow a controlled cure, and walk you through aftercare. Coatings are not scratch-proof, and we will always be clear about what they can and cannot do.',
    ],
    idealFor: [
      'New cars you want to keep looking new',
      'Owners who want easier, faster washing',
      'Cars parked outdoors in sun and salt air',
    ],
    includes: [
      'Enhancement polish to perfect the paint first',
      'Coating on paint, wheel faces and glass',
      '2-, 5- or 7-year coating packages',
      'Controlled cure and final inspection',
      'Written aftercare guide',
      'First maintenance wash included',
    ],
    faqs: [
      {
        q: 'How long does a ceramic coating last in Florida?',
        a: 'It depends on the package and on maintenance. With regular coating-safe washes, our 2-, 5- and 7-year packages are rated to hold their gloss and water behavior for those periods. Intense UV and salt air make maintenance especially important here.',
      },
      {
        q: 'How do I wash my car after it has been coated?',
        a: 'Wait about a week for the coating to fully cure, then hand wash with a pH-neutral shampoo. Avoid automatic brush washes and harsh degreasers. We include a written aftercare guide and the first maintenance wash.',
      },
    ],
    guide: 'ceramic-coating-vs-wax',
    priceFrom: 899,
    duration: '1–3 days',
    featured: true,
  },
  {
    slug: 'maintenance-plans',
    name: 'Premium Maintenance Plans',
    icon: CalendarSync,
    image: images.pressureRinse,
    seoTitle: 'Car Detailing Maintenance Plans in South Florida | Apex',
    seoDescription:
      'Biweekly or monthly detailing maintenance plans in Deerfield Beach, Boca Raton, Pompano Beach and Fort Lauderdale. Coating-safe washes at your home or office.',
    headline: ['Keep the finish', 'freshly detailed.'],
    summary: 'Recurring visits that keep your finish looking freshly detailed.',
    description:
      'Biweekly or monthly visits at your home or office, using coating-safe methods so the work you invested in keeps its gloss for years.',
    body: [
      'The quickest way to undo a paint correction or ceramic coating is an automatic car wash. Maintenance plans exist so you never need one. We come to you on a regular schedule and wash, dry and refresh the car with the same paint-safe methods used in our full details.',
      'Each visit includes a coating-safe hand wash, an interior vacuum and wipe-down, glass, wheels and tires, plus a sealant or coating topper that keeps water beading strong. Members get priority scheduling, which helps during busy months like lovebug season and the holidays.',
    ],
    idealFor: [
      'Coated or recently corrected vehicles',
      'Busy professionals who want it handled',
      'Keeping a car consistently show-ready',
    ],
    includes: [
      'Biweekly or monthly scheduling',
      'Coating-safe hand wash and blow-dry',
      'Interior vacuum and wipe-down',
      'Glass, wheels and tire dressing',
      'Sealant or coating topper each visit',
      'Priority booking for members',
    ],
    faqs: [
      {
        q: 'Do I need a ceramic coating to join a maintenance plan?',
        a: 'No. Plans work for any car, but they are especially valuable after a coating or paint correction because they protect that investment.',
      },
      {
        q: 'Can I pause or change my plan?',
        a: 'Yes. You can switch between biweekly and monthly visits or pause around travel. Just let us know before your next scheduled visit.',
      },
    ],
    guide: 'how-often-should-you-detail-your-car',
    priceFrom: 129,
    priceSuffix: '/ visit',
    duration: '1.5–2.5 hours per visit',
    featured: false,
  },
];

export const featuredServices = services.filter((s) => s.featured);

export const getService = (slug) => services.find((s) => s.slug === slug);

export const formatPrice = (n) => `$${n.toLocaleString('en-US')}`;
