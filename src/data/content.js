import { Award, FlaskConical, MapPinned, ReceiptText, Sun, Truck } from 'lucide-react';
import { images } from './images.js';

/** "Why Apex" value propositions */
export const reasons = [
  {
    icon: Truck,
    title: 'We come to you',
    text: 'Fully mobile, with our own water and power. Your driveway, your office lot or your condo garage.',
  },
  {
    icon: FlaskConical,
    title: 'Paint-safe by default',
    text: 'pH-neutral chemistry, two-bucket washing and fresh microfiber for every panel. No shortcuts that cause swirls.',
  },
  {
    icon: Award,
    title: 'Correction & coating specialists',
    text: 'Our focus is paint refinement and ceramic protection, so we do it with a specialist’s discipline.',
  },
  {
    icon: Sun,
    title: 'Built for Florida',
    text: 'Intense UV, salt air, hard water and lovebug season each call for a different approach. We plan for all of them.',
  },
  {
    icon: ReceiptText,
    title: 'Clear, upfront quotes',
    text: 'We inspect first and quote before we start. No upsells on the driveway.',
  },
  {
    icon: MapPinned,
    title: 'Local and accountable',
    text: 'Based in Deerfield Beach and serving our own neighbors from Boca Raton to Fort Lauderdale.',
  },
];

/** Signature four-step process */
export const processSteps = [
  {
    title: 'Inspect',
    text: 'We walk the vehicle with you under LED lighting, note its condition and agree on the goal.',
  },
  {
    title: 'Decontaminate',
    text: 'Foam, hand wash, iron removal and clay strip away everything that dulls the finish.',
  },
  {
    title: 'Refine',
    text: 'Machine polishing and interior hand work bring every surface back to its best.',
  },
  {
    title: 'Protect',
    text: 'Sealant or ceramic coating locks in the result and makes upkeep effortless.',
  },
];

/**
 * SAMPLE testimonials — written for this concept site. The UI labels them as
 * sample content. Replace with genuine, attributed reviews for a real client.
 */
export const testimonials = [
  {
    quote:
      'They set up in my condo garage in Boca and my black 911 looked better than the day I picked it up. Every swirl mark is gone.',
    name: 'Daniel R.',
    location: 'Boca Raton',
    vehicle: 'Porsche 911 Carrera',
    service: 'Paint Correction',
  },
  {
    quote:
      'Lovebug season wrecked my front end. Apex got all of it off without leaving a mark, and with the coating, washing it now takes five minutes.',
    name: 'Marisol T.',
    location: 'Pompano Beach',
    vehicle: 'Tesla Model Y',
    service: 'Ceramic Coating',
  },
  {
    quote:
      'Two kids, one dog and a Suburban. I didn’t think the interior could come back from that. It smells new.',
    name: 'Kevin & Jenna L.',
    location: 'Parkland',
    vehicle: 'Chevrolet Suburban',
    service: 'Interior Detail',
  },
  {
    quote:
      'A year on the monthly plan now. They’re on time every visit, the standard never slips, and I never have to think about it.',
    name: 'Andre M.',
    location: 'Fort Lauderdale',
    vehicle: 'BMW M340i',
    service: 'Maintenance Plan',
  },
];

/**
 * Before/after comparisons. The "before" state is a CSS-simulated
 * treatment of the same photo (dulled, hazed, swirled). It is labelled in the UI
 * as an illustration, not a documented client result.
 */
export const comparisons = [
  {
    id: 'correction',
    label: 'Paint Correction',
    title: 'Swirl removal on black paint',
    image: images.audiRs,
  },
  {
    id: 'ceramic',
    label: 'Ceramic Coating',
    title: 'Restored depth and gloss',
    image: images.amgGtR,
  },
  {
    id: 'interior',
    label: 'Interior',
    title: 'Cabin deep clean and conditioning',
    image: images.cabin,
  },
];
