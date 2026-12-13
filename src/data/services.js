import { Armchair, CalendarSync, Car, Disc3, Droplets, ShieldCheck } from 'lucide-react';
import { images } from './images.js';

/**
 * Service catalogue. Prices are ILLUSTRATIVE starting points for a concept
 * site, not real quotes — the UI labels them as such everywhere they appear.
 */

export const PRICING_NOTE =
  'Illustrative starting prices for sedans and coupes. Final quotes depend on vehicle size and condition.';

export const services = [
  {
    slug: 'exterior',
    name: 'Exterior Detail',
    icon: Droplets,
    image: images.handWash,
    summary: 'A meticulous hand wash, full decontamination, and durable protection.',
    description:
      'More than a wash. We lift bonded contamination from the paint, deep-clean wheels and tires, and seal everything so it stays glossy through the Florida sun.',
    includes: [
      'pH-neutral foam pre-wash and two-bucket hand wash',
      'Wheel faces, barrels and tires deep cleaned',
      'Iron fallout and tar removal',
      'Clay bar decontamination',
      'Hand-applied paint sealant (≈ 3 months)',
      'Streak-free glass, dressed tires and trim',
    ],
    priceFrom: 149,
    duration: '2–3 hours',
    featured: true,
  },
  {
    slug: 'interior',
    name: 'Interior Detail',
    icon: Armchair,
    image: images.cabin,
    summary: 'A deep reset for every surface you touch, sit on and breathe in.',
    description:
      'Steam, extraction and careful hand work bring the cabin back to showroom condition, with UV protection to keep dashboards and leather from fading.',
    includes: [
      'Full vacuum, including trunk and crevices',
      'Steam cleaning of vents, consoles and cupholders',
      'Hot-water extraction of carpets and mats',
      'Leather cleaning and conditioning',
      'Non-greasy UV protectant on dash and trim',
      'Odor neutralization and interior glass',
    ],
    priceFrom: 179,
    duration: '2.5–4 hours',
    featured: true,
  },
  {
    slug: 'full-detail',
    name: 'Full Interior & Exterior',
    icon: Car,
    image: images.amgGtR,
    summary: 'The complete treatment, inside and out, in a single visit.',
    description:
      'Our most requested package combines the full exterior and interior details with the finishing touches that make a car feel brand new.',
    includes: [
      'Everything in the Exterior Detail',
      'Everything in the Interior Detail',
      'Door jambs and fuel door cleaned',
      'Engine bay wipe-down (on request)',
      'Final inspection under LED lighting',
    ],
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
    summary: 'Machine polishing that removes swirls and restores true depth.',
    description:
      'We measure, test and machine-polish the clear coat to remove swirl marks, light scratches, water spots and oxidation, from a one-step enhancement up to multi-stage correction.',
    includes: [
      'Paint depth readings and inspection',
      'Full wash plus chemical and mechanical decontamination',
      'Taping of trim, badges and sensitive edges',
      'One-step or multi-stage machine polishing',
      'Panel wipe to reveal true results',
      'Sealant or coating-ready finish',
    ],
    priceFrom: 549,
    duration: '1–2 days',
    featured: false,
  },
  {
    slug: 'ceramic-coating',
    name: 'Ceramic Coating',
    icon: ShieldCheck,
    image: images.porscheSunset,
    summary: 'Long-term gloss and protection engineered for South Florida.',
    description:
      'A professional-grade ceramic coating bonds to your clear coat for lasting gloss, strong water beading and easier cleaning through UV, salt air and lovebug season.',
    includes: [
      'Enhancement polish to perfect the paint first',
      'Coating on paint, wheel faces and glass',
      '2-, 5- or 7-year coating packages',
      'Controlled cure and final inspection',
      'Written aftercare guide',
      'First maintenance wash included',
    ],
    priceFrom: 899,
    duration: '1–3 days',
    featured: true,
  },
  {
    slug: 'maintenance',
    name: 'Premium Maintenance Plans',
    icon: CalendarSync,
    image: images.pressureRinse,
    summary: 'Recurring visits that keep your finish looking freshly detailed.',
    description:
      'Biweekly or monthly visits at your home or office, using coating-safe methods so the work you invested in keeps its gloss for years.',
    includes: [
      'Biweekly or monthly scheduling',
      'Coating-safe hand wash and blow-dry',
      'Interior vacuum and wipe-down',
      'Glass, wheels and tire dressing',
      'Sealant or coating topper each visit',
      'Priority booking for members',
    ],
    priceFrom: 129,
    priceSuffix: '/ visit',
    duration: '1.5–2.5 hours per visit',
    featured: false,
  },
];

export const featuredServices = services.filter((s) => s.featured);

export const formatPrice = (n) => `$${n.toLocaleString('en-US')}`;
