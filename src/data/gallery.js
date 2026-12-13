import { images } from './images.js';

export const galleryCategories = [
  { id: 'all', label: 'All work' },
  { id: 'luxury', label: 'Luxury vehicles' },
  { id: 'correction', label: 'Paint correction' },
  { id: 'ceramic', label: 'Ceramic coating' },
  { id: 'interior', label: 'Interior' },
];

/**
 * `span` controls the editorial grid: 'wide' = 2 columns, 'tall' = 2 rows.
 * Representative photography: see note in images.js.
 */
export const galleryItems = [
  { image: images.heroSedan, category: 'luxury', title: 'Studio finish', span: 'wide' },
  { image: images.porscheSunset, category: 'ceramic', title: 'Satin black, sealed', span: 'tall' },
  { image: images.headlightMacro, category: 'correction', title: 'Clarity up close' },
  { image: images.cabinWheel, category: 'interior', title: 'Conditioned leather' },
  { image: images.handWash, category: 'correction', title: 'Two-bucket prep wash', span: 'wide' },
  { image: images.rollsPalms, category: 'luxury', title: 'Two-tone Wraith' },
  { image: images.pressureRinse, category: 'ceramic', title: 'Hydrophobic sheeting' },
  { image: images.amgStripe, category: 'correction', title: 'Stripe-safe polishing', span: 'tall' },
  { image: images.cabin, category: 'interior', title: 'Full cabin reset', span: 'wide' },
  { image: images.lamboBlack, category: 'ceramic', title: 'Deep gloss on black' },
  { image: images.amgHarbor, category: 'luxury', title: 'Harbor ready' },
  { image: images.bmwM4, category: 'correction', title: 'Swirl-free gray metallic' },
  { image: images.cabinScreen, category: 'interior', title: 'Dust-free console' },
  { image: images.huracanWhite, category: 'ceramic', title: 'Coated white pearl', span: 'wide' },
  { image: images.amgAutumn, category: 'luxury', title: 'Reflections, restored' },
  { image: images.rollsGrille, category: 'luxury', title: 'Chrome brought back' },
  { image: images.headlightAudi, category: 'ceramic', title: 'Gloss under LED' },
  { image: images.bmwM4Studio, category: 'luxury', title: 'Showroom spec', span: 'wide' },
];
