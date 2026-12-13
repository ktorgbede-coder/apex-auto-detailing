import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Button.css';

/**
 * One button API for three elements:
 *  - `to`   → client-side <Link>
 *  - `href` → native <a> (tel:, mailto:, external)
 *  - none   → <button>
 *
 * variant: 'primary' | 'outline' | 'link'
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  size,
  block = false,
  arrow = variant !== 'outline',
  icon: Icon,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size && `btn--${size}`,
    block && 'btn--block',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {Icon && <Icon size={18} strokeWidth={1.75} aria-hidden="true" />}
      <span>{children}</span>
      {arrow && !Icon && <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" className="btn__arrow" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
