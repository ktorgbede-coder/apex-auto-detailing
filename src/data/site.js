/**
 * Global business details.
 *
 * ⚠️ PLACEHOLDERS — this is a fictional business. The phone number uses the
 * 555-01xx range reserved for fiction and the email uses the reserved
 * `.example` domain, so nothing here reaches a real person.
 * Replace these values when adapting the site for a real client.
 */

export const site = {
  name: 'Apex Auto Detailing',
  shortName: 'Apex',
  tagline: 'Perfection Is In The Details.',
  url: 'https://apexautod3tail.netlify.app',
  phone: '(555) 555-0100',
  phoneHref: 'tel:+15555550100',
  email: 'hello@apexdetailing.example',
  location: 'Deerfield Beach, FL',
  // Service-area business: city-level address only (no street), as Google
  // recommends for businesses that travel to customers.
  address: { locality: 'Deerfield Beach', region: 'FL', postalCode: '33441', country: 'US' },
  priceRange: '$$–$$$',
  addressNote: 'Mobile service. Studio address shared when you book.',
  hours: [
    { days: 'Mon – Fri', time: '7:30 AM – 6:00 PM', schema: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '18:00' } },
    { days: 'Saturday', time: '8:00 AM – 4:00 PM', schema: { days: ['Saturday'], opens: '08:00', closes: '16:00' } },
    { days: 'Sunday', time: 'Closed' },
  ],
};

export const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/guides', label: 'Guides' },
  { to: '/contact', label: 'Contact' },
];

export const serviceAreas = {
  primary: ['Deerfield Beach', 'Boca Raton', 'Pompano Beach', 'Fort Lauderdale'],
  surrounding: [
    'Delray Beach',
    'Hillsboro Beach',
    'Lighthouse Point',
    'Parkland',
    'Coconut Creek',
    'Coral Springs',
    'Margate',
    'Lauderdale-by-the-Sea',
    'Wilton Manors',
  ],
};
