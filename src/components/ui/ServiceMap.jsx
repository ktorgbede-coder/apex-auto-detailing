import './ServiceMap.css';

/**
 * Stylized coverage map of the Broward / south Palm Beach coast.
 * City positions are projected from real lat/long, so geography is faithful
 * without pulling in a map library or third-party tiles.
 */
const cities = [
  { name: 'Delray Beach', x: 302, y: 50, side: 'right' },
  { name: 'Boca Raton', x: 289, y: 168, side: 'right', primary: true },
  { name: 'Deerfield Beach', x: 268, y: 214, side: 'right', primary: true, home: true },
  { name: 'Lighthouse Point', x: 284, y: 263, side: 'right' },
  { name: 'Pompano Beach', x: 237, y: 307, side: 'right', primary: true },
  { name: 'Wilton Manors', x: 220, y: 396, side: 'left' },
  { name: 'Fort Lauderdale', x: 222, y: 440, side: 'right', primary: true },
  { name: 'Parkland', x: 97, y: 224, side: 'left' },
  { name: 'Coral Springs', x: 56, y: 269, side: 'right' },
  { name: 'Coconut Creek', x: 170, y: 291, side: 'left' },
];

const coast = 'M322 0 L318 40 L309 150 L300 215 L292 265 L287 320 L280 370 L272 420 L266 470 L263 500';

export default function ServiceMap() {
  return (
    <svg
      className="service-map"
      viewBox="0 0 480 500"
      role="img"
      aria-labelledby="map-title map-desc"
    >
      <title id="map-title">Apex service area map</title>
      <desc id="map-desc">
        A coastal map centered on Deerfield Beach, with a 15-mile service radius covering Delray Beach and Boca Raton
        to the north and Pompano Beach and Fort Lauderdale to the south.
      </desc>

      <defs>
        <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgb(255 255 255 / 0.04)" />
        </pattern>
        <clipPath id="map-clip">
          <rect width="480" height="500" rx="6" />
        </clipPath>
      </defs>

      <g clipPath="url(#map-clip)">
        <rect width="480" height="500" fill="url(#map-grid)" />
        {/* Atlantic */}
        <path d={`${coast} L480 500 L480 0 Z`} className="service-map__ocean" />
        {[18, 36, 54].map((o) => (
          <path key={o} d={coast} transform={`translate(${o} 0)`} className="service-map__swell" />
        ))}
        <path d={coast} className="service-map__coast" />

        {/* Coverage */}
        <circle cx="268" cy="214" r="250" className="service-map__radius" />
        <circle cx="268" cy="214" r="150" className="service-map__radius service-map__radius--inner" />

        {cities.map((c) => (
          <g key={c.name} className={`service-map__city ${c.primary ? 'is-primary' : ''} ${c.home ? 'is-home' : ''}`}>
            {c.home && <circle cx={c.x} cy={c.y} r="14" className="service-map__pulse" />}
            <circle cx={c.x} cy={c.y} r={c.primary ? 5 : 3} />
            <text
              x={c.side === 'right' ? c.x + 12 : c.x - 12}
              y={c.y + 4}
              textAnchor={c.side === 'right' ? 'start' : 'end'}
            >
              {c.name}
            </text>
          </g>
        ))}

        <text x="400" y="486" className="service-map__ocean-label">
          Atlantic
        </text>
        <g transform="translate(36 40)" className="service-map__compass">
          <path d="M0 -14 L5 4 L0 0 L-5 4 Z" />
          <text y="20" textAnchor="middle">
            N
          </text>
        </g>
      </g>
    </svg>
  );
}
