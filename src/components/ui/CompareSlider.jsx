import { useId, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import Photo from './Photo.jsx';
import './CompareSlider.css';

/**
 * Before/after comparison.
 *
 * Built on a native <input type="range">, so it gets keyboard support
 * (arrows, Home/End, PageUp/PageDown), touch dragging and screen-reader
 * semantics for free. The range covers the whole image, so clicking or
 * dragging anywhere works and nothing is mouse-only.
 *
 * The "before" layer is the same photo with a CSS treatment (haze, dulled
 * color, swirl texture). It is labelled as a simulation in the UI.
 */
export default function CompareSlider({ image, title, variant = 'paint', sizes = '100vw', ratio = 16 / 10 }) {
  const [position, setPosition] = useState(50);
  const id = useId();

  return (
    <figure className={`compare compare--${variant}`} style={{ '--pos': `${position}%`, '--ratio': ratio }}>
      <div className="compare__stage">
        <div className="compare__layer compare__after">
          <Photo image={image} ratio={ratio} widths={[640, 1000, 1400]} sizes={sizes} alt={`After: ${image.alt}`} />
        </div>
        <div className="compare__layer compare__before" aria-hidden="true">
          <Photo image={image} ratio={ratio} widths={[640, 1000, 1400]} sizes={sizes} alt="" />
          <span className="compare__texture" />
        </div>

        <span className="compare__tag compare__tag--before" aria-hidden="true">
          Before
        </span>
        <span className="compare__tag compare__tag--after" aria-hidden="true">
          After
        </span>

        <span className="compare__divider" aria-hidden="true">
          <span className="compare__handle">
            <MoveHorizontal size={18} strokeWidth={1.75} />
          </span>
        </span>

        <label htmlFor={id} className="visually-hidden">
          Comparison slider for {title}: move to reveal more of the before or after view
        </label>
        <input
          id={id}
          className="compare__range"
          type="range"
          min="0"
          max="100"
          step="1"
          value={position}
          aria-valuetext={`${position}% before view shown`}
          onChange={(e) => setPosition(Number(e.target.value))}
        />
      </div>
      <figcaption className="compare__caption">
        <span>{title}</span>
        <span className="label">Simulated “before” for illustration</span>
      </figcaption>
    </figure>
  );
}
