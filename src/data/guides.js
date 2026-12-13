import { images } from './images.js';

/**
 * Car care guides: original, practical content that answers what
 * South Florida drivers actually search for. Each guide links to the most
 * relevant service (`service`) and is published at /guides/:slug.
 *
 * Section shape: { heading, paragraphs?, list?, table? }
 */

export const GUIDES_PUBLISHED = '2026-12-13';

export const guides = [
  {
    slug: 'benefits-of-professional-car-detailing',
    title: 'The Benefits of Professional Car Detailing',
    seoTitle: 'Benefits of Professional Car Detailing | Apex Auto Detailing',
    description:
      'What professional car detailing actually does for your vehicle, from protecting paint in the Florida sun to resale value, and how it differs from a car wash.',
    excerpt: 'Why a proper detail protects your paint, your interior and your resale value, and how it differs from a car wash.',
    image: images.handWash,
    readMinutes: 5,
    service: 'full-detailing',
    takeaways: [
      'Detailing removes contamination a wash leaves behind and adds protection.',
      'Correct methods prevent the swirl marks that automatic washes cause.',
      'Well-kept paint and interiors support stronger resale and trade-in value.',
    ],
    sections: [
      {
        heading: 'Detailing is not just an expensive car wash',
        paragraphs: [
          'A car wash removes loose dirt from the surface. A detail goes further: it decontaminates, restores and protects. That means removing bonded contaminants like iron particles and tar, cleaning areas a wash never reaches such as door jambs and wheel barrels, deep-cleaning the interior, and finishing with a layer of protection.',
          'The difference shows most on close inspection. After a wash, run your hand across the paint inside a plastic sandwich bag and it often feels gritty. After a proper decontamination it feels like glass, and wax, sealant or coatings bond far better to that clean surface.',
        ],
      },
      {
        heading: 'Protection against South Florida conditions',
        paragraphs: [
          'Paint in Deerfield Beach, Boca Raton and Fort Lauderdale deals with year-round UV exposure, salt air near the coast, sprinkler water rich in minerals, and lovebug season twice a year. Each of these attacks the clear coat in a different way, and most of the damage is slow and cumulative, so it is easy to miss until the paint looks dull or spotted.',
          'Regular detailing interrupts that process. Contaminants are removed before they etch in, and a fresh layer of protection takes the brunt of the sun and weather instead of your clear coat.',
        ],
      },
      {
        heading: 'It prevents damage, not just dirt',
        paragraphs: [
          'Most swirl marks on modern cars come from washing, not driving. Automatic brushes and dirty sponges drag grit across the paint. Professional detailers use methods specifically designed to avoid this:',
        ],
        list: [
          'A foam pre-wash that loosens grit before anything touches the paint',
          'The two-bucket method, so dirt rinsed from the mitt never goes back onto the car',
          'Clean, dedicated microfiber for paint, wheels, glass and interior',
          'pH-neutral products that don’t strip existing protection',
        ],
      },
      {
        heading: 'A healthier, more comfortable interior',
        paragraphs: [
          'Interiors collect dust, allergens, spilled drinks and, in humid climates, the conditions for musty odors. Professional interior detailing removes what vacuuming leaves behind and protects leather and dashboards from cracking and fading in the heat.',
        ],
      },
      {
        heading: 'Stronger resale and trade-in value',
        paragraphs: [
          'Condition affects what a buyer or dealer will offer. Clean, glossy paint and a fresh interior signal a well-maintained car. Detailing will not change a vehicle’s history, but it ensures the car presents as well as it genuinely can, and preventing damage is always cheaper than repairing it later.',
        ],
      },
    ],
  },
  {
    slug: 'ceramic-coating-vs-wax',
    title: 'Ceramic Coating vs. Traditional Wax: What’s the Difference?',
    seoTitle: 'Ceramic Coating vs. Wax: What’s the Difference? | Apex',
    description:
      'Ceramic coating vs. traditional car wax compared: durability, protection, gloss, cost and maintenance, with honest advice for South Florida drivers.',
    excerpt: 'Durability, protection, gloss and cost compared, plus honest advice on which makes sense for your car.',
    image: images.porscheSunset,
    readMinutes: 6,
    service: 'ceramic-coating',
    takeaways: [
      'Wax lasts weeks to a few months; a professional coating is designed to last years.',
      'Coatings make cleaning easier and resist UV and chemicals better, but are not scratch-proof.',
      'A coating locks in the paint’s condition, so correction should come first.',
    ],
    sections: [
      {
        heading: 'What traditional wax does',
        paragraphs: [
          'Car wax, whether natural carnauba or a blend, is a soft layer that sits on top of your clear coat. It adds warmth and gloss and makes water bead, and it gives the paint a thin sacrificial layer against the elements.',
          'Its weakness is durability. Heat, UV, rain and detergents break wax down quickly. In South Florida, where cars sit in strong sun most of the year, a coat of wax may only provide meaningful protection for a few weeks. Synthetic paint sealants last longer, typically a few months, but they share the same basic limitation.',
        ],
      },
      {
        heading: 'What a ceramic coating does',
        paragraphs: [
          'A ceramic coating is a liquid, typically silica-based, that chemically bonds to the clear coat and cures into a hard, transparent layer. Because it bonds rather than simply sitting on the surface, it resists washing, heat and UV far better than wax, and professional coatings are rated for multiple years when properly maintained.',
          'The everyday benefit most owners notice is how much easier the car is to clean. Dirt, bug residue and water have a harder time sticking, so washes are faster and gentler on the paint.',
        ],
      },
      {
        heading: 'Side-by-side comparison',
        table: {
          head: ['', 'Traditional wax', 'Ceramic coating'],
          rows: [
            ['Typical durability', 'Weeks to a few months', 'Multiple years with maintenance'],
            ['UV and chemical resistance', 'Low', 'High'],
            ['Ease of cleaning', 'Modest improvement', 'Significant improvement'],
            ['Scratch protection', 'Minimal', 'Minor marring resistance only'],
            ['Upfront cost', 'Low', 'Higher, as it includes paint prep'],
            ['Reapplication', 'Frequent', 'Toppers during maintenance washes'],
          ],
        },
      },
      {
        heading: 'Common misconceptions about coatings',
        list: [
          'Coatings are not scratch-proof. They resist light marring, but rock chips and deep scratches still happen.',
          'Coated cars still need washing. They just get clean more easily and stay clean longer.',
          'A coating does not fix defects. It magnifies the paint underneath, swirls included, which is why paint correction comes first.',
        ],
      },
      {
        heading: 'Which is right for you?',
        paragraphs: [
          'Wax or sealant suits owners who enjoy regular hands-on care, cars kept for a short time, or tight budgets. A ceramic coating makes sense if you plan to keep the car for a few years, park outdoors, want washing to be quicker, or have just invested in paint correction and want to protect the result. Either way, the protection only works on a properly cleaned and decontaminated surface.',
        ],
      },
    ],
  },
  {
    slug: 'why-paint-correction-matters',
    title: 'Why Paint Correction Matters (Especially Before a Ceramic Coating)',
    seoTitle: 'Why Paint Correction Matters | Apex Auto Detailing',
    description:
      'What paint correction is, how it removes swirl marks and oxidation, what it cannot fix, and why it should always come before a ceramic coating.',
    excerpt: 'How machine polishing removes swirls and oxidation, what it can’t fix, and why it comes before any coating.',
    image: images.amgStripe,
    readMinutes: 5,
    service: 'paint-correction',
    takeaways: [
      'Paint correction removes defects by leveling a microscopic layer of clear coat.',
      'Wax and glaze only hide swirls temporarily; correction removes them.',
      'Always correct before coating, or the coating seals the defects in.',
    ],
    sections: [
      {
        heading: 'What paint correction actually is',
        paragraphs: [
          'Your car’s color is protected by a clear coat, a transparent layer usually thinner than a sheet of paper. Over time it collects fine scratches, swirl marks, water-spot etching and oxidation. These defects scatter light instead of reflecting it cleanly, which is why paint can look dull or hazy even when it is clean.',
          'Paint correction uses a machine polisher, pads and abrasive compounds to level the clear coat very slightly, until the surface is flat enough to reflect light evenly again. Done properly, the result is not just shinier. It is clearer, with sharper reflections and deeper color.',
        ],
      },
      {
        heading: 'Hiding defects vs. removing them',
        paragraphs: [
          'Many products promise to remove swirls, but most glazes and filler waxes simply fill them in. The finish looks better for a few weeks until the filler washes away and the defects return. Correction removes the defect itself, so the improvement lasts as long as the paint is washed carefully.',
        ],
      },
      {
        heading: 'Why it is done carefully, and measured',
        paragraphs: [
          'Clear coat cannot be replaced once it is removed, so responsible correction is about doing as little as necessary. A professional should:',
        ],
        list: [
          'Measure paint thickness with a paint depth gauge before polishing',
          'Test a small section to find the least aggressive method that works',
          'Tape off trim, badges and sharp edges where paint is thinnest',
          'Inspect under strong lighting after wiping away polishing oils',
        ],
      },
      {
        heading: 'What paint correction can’t fix',
        paragraphs: [
          'Correction works within the clear coat. Scratches that have gone through it, often ones you can catch with a fingernail, along with rock chips and failing or peeling clear coat, cannot be polished away safely. A good detailer will tell you upfront what is realistic for your car.',
        ],
      },
      {
        heading: 'Why correction comes before a ceramic coating',
        paragraphs: [
          'A ceramic coating bonds to the paint and preserves its exact condition for years, defects included. Coating over swirled paint gives you long-lasting, well-protected swirls. That is why every professional coating starts with at least an enhancement polish: it ensures the finish you are locking in is the best the paint can look.',
        ],
      },
    ],
  },
  {
    slug: 'how-often-should-you-detail-your-car',
    title: 'How Often Should You Detail Your Car in South Florida?',
    seoTitle: 'How Often Should You Detail Your Car in Florida? | Apex',
    description:
      'A practical detailing schedule for South Florida drivers: how often to wash, fully detail, protect and correct your car, based on how and where you drive.',
    excerpt: 'A practical schedule for washing, detailing and protecting a car in sun, salt air and lovebug season.',
    image: images.pressureRinse,
    readMinutes: 4,
    service: 'maintenance-plans',
    takeaways: [
      'Wash every one to two weeks; more often near the beach or during lovebug season.',
      'A full interior and exterior detail every three to six months suits most drivers.',
      'Protection needs renewing on its own schedule, depending on wax, sealant or coating.',
    ],
    sections: [
      {
        heading: 'Why Florida cars need more frequent care',
        paragraphs: [
          'Guidance written for milder climates often underestimates what cars go through here. Strong sun breaks down protection faster, coastal salt air settles on paint, afternoon storms leave mineral spots as water evaporates, and lovebug remains become acidic as they bake in the heat. Contaminants that sit for weeks do more damage than ones removed within days.',
        ],
      },
      {
        heading: 'A practical schedule',
        table: {
          head: ['Service', 'Typical frequency', 'Notes'],
          rows: [
            ['Maintenance wash', 'Every 1–2 weeks', 'Weekly near the beach or in bug season'],
            ['Full interior and exterior detail', 'Every 3–6 months', 'Seasonal reset for most daily drivers'],
            ['Wax', 'Every 4–6 weeks', 'Breaks down quickly in heat and UV'],
            ['Paint sealant', 'Every 3–4 months', 'Often applied during a full detail'],
            ['Ceramic coating', 'Every few years', 'Plus toppers during maintenance washes'],
            ['Paint correction', 'Only when needed', 'Usually once, then maintained'],
          ],
        },
      },
      {
        heading: 'Adjust for how you use your car',
        list: [
          'Parked outdoors or near the coast: shorten every interval.',
          'Garaged and lightly driven: a full detail every six months is often enough.',
          'Kids, pets or rideshare: plan interior details more often than exterior ones.',
          'Ceramic coated: frequent gentle washes matter more than frequent full details.',
        ],
      },
      {
        heading: 'Signs your car is due',
        paragraphs: [
          'If water no longer beads on the paint, the surface feels rough after washing, you can see swirls in direct sun, or the cabin smells stale even after vacuuming, it is time. A maintenance plan takes the guesswork out by putting regular, paint-safe washes on a schedule, so the deeper work lasts longer between visits.',
        ],
      },
    ],
  },
  {
    slug: 'interior-detailing-benefits',
    title: 'Interior Detailing: Benefits Beyond a Clean Cabin',
    seoTitle: 'Interior Car Detailing Benefits | Apex Auto Detailing',
    description:
      'The benefits of professional interior car detailing: cleaner air, odor removal, protecting leather and dashboards from Florida heat, and better resale value.',
    excerpt: 'Cleaner air, fewer odors, protected leather and dashboards, and a cabin that holds its value in the heat.',
    image: images.cabin,
    readMinutes: 4,
    service: 'interior-detailing',
    takeaways: [
      'Deep cleaning removes allergens, bacteria and odor sources vacuuming misses.',
      'UV protection and conditioning help prevent cracked dashboards and dry leather.',
      'A well-kept interior is one of the first things buyers notice.',
    ],
    sections: [
      {
        heading: 'Cleaner air and fewer allergens',
        paragraphs: [
          'Dust, pollen, pet dander and food crumbs collect in carpets, seat seams and air vents, and the HVAC system circulates them every time you drive. Professional interior detailing uses steam, hot-water extraction and detailing brushes to remove what a household vacuum leaves behind, which can make a noticeable difference for passengers with allergies.',
        ],
      },
      {
        heading: 'Removing odors at the source',
        paragraphs: [
          'Air fresheners mask odors; detailing removes their cause. Spilled drinks, damp floor mats and humidity can lead to musty smells, especially in a Florida summer. Extraction cleans the fibers where odors live, and dedicated odor treatments neutralize what remains rather than covering it up.',
        ],
      },
      {
        heading: 'Protection from heat and sun',
        paragraphs: [
          'Cabin temperatures in a parked car can climb far above the outside air, and UV through the glass is relentless. Over time, untreated dashboards fade and crack, and leather dries out and splits at the seams. Interior detailing addresses this with:',
        ],
        list: [
          'Leather cleaning to remove body oils and grime that break down the surface',
          'Conditioning to keep leather supple',
          'A non-greasy UV protectant on dashboards, door panels and trim',
        ],
      },
      {
        heading: 'Comfort, focus and resale value',
        paragraphs: [
          'A clean cabin is simply a better place to spend your commute, and clear interior glass reduces glare when driving into the sun. When it is time to sell or trade in, interior condition is one of the first things buyers and appraisers judge. Stains, odors and worn leather suggest neglect even if the car has been mechanically well maintained.',
        ],
      },
    ],
  },
];

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
