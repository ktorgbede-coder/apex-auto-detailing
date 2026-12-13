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
  url: 'https://apex-auto-detailing.netlify.app',
  phone: '(954) 555-0142',
  phoneHref: 'tel:+19545550142',
  email: 'hello@apexdetailing.example',
  location: 'Deerfield Beach, FL',
  addressNote: 'Mobile service. Studio address shared when you book.',
  hours: [
    { days: 'Mon – Fri', time: '7:30 AM – 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 4:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

export const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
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
