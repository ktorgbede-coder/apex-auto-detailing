import './Logo.css';

/** Wordmark: an apex/peak glyph + expanded "APEX" + mono descriptor. */
export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`.trim()}>
      <svg className="logo__mark" viewBox="0 0 40 32" aria-hidden="true" focusable="false">
        <path d="M20 1 39 31h-8.6L20 14.2 9.6 31H1Z" fill="currentColor" />
        <path d="M15.2 26h9.6l-2.2-3.6h-5.2Z" fill="currentColor" opacity="0.45" />
      </svg>
      <span className="logo__type">
        {/* The space keeps the accessible text "Apex Auto Detailing" (grid ignores it visually). */}
        <span className="logo__name">Apex</span>{' '}
        <span className="logo__sub">Auto Detailing</span>
      </span>
    </span>
  );
}
