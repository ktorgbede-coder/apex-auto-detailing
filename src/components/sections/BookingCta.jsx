import { Phone } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Photo from '../ui/Photo.jsx';
import Reveal from '../ui/Reveal.jsx';
import { images } from '../../data/images.js';
import { site } from '../../data/site.js';
import './BookingCta.css';

/** Full-bleed closing call-to-action, reused at the end of every page. */
export default function BookingCta({
  title = (
    <>
      Your car, at its <em>absolute best.</em>
    </>
  ),
  text = 'Tell us about your vehicle and the finish you want. We’ll recommend the right service and confirm a time that suits you.',
  image = images.lamboBlack,
}) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta__media" aria-hidden="true">
        <Photo image={image} alt="" widths={[800, 1400, 2000]} sizes="100vw" />
      </div>
      <div className="container cta__inner">
        <Reveal className="cta__content">
          <p className="label label--gold">Book your detail</p>
          <h2 id="cta-title" className="display h-lg">
            {title}
          </h2>
          <p className="lead">{text}</p>
          <div className="cta__actions">
            <Button to="/contact">Book Your Detail</Button>
            <Button href={site.phoneHref} variant="outline" icon={Phone}>
              {site.phone}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
