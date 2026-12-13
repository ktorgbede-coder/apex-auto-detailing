import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import Seo from '../components/ui/Seo.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import BookingForm from '../components/forms/BookingForm.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { serviceAreas, site } from '../data/site.js';
import './Contact.css';

const nextSteps = [
  { title: 'We review your request', text: 'Usually within one business day.' },
  { title: 'We confirm time & quote', text: 'A firm price based on your vehicle and its condition.' },
  { title: 'We arrive fully equipped', text: 'Water, power and lighting included. You just hand us the keys.' },
];

export default function Contact() {
  return (
    <>
      <Seo
        title="Book a Detail"
        description="Request a mobile detailing appointment in Deerfield Beach, Boca Raton, Pompano Beach or Fort Lauderdale. Choose your service and preferred date."
      />
      <PageHero
        compact
        eyebrow="Contact"
        title={
          <>
            Book your <em>detail.</em>
          </>
        }
        lead="Share a few details about your vehicle. We’ll confirm availability, recommend the right service and send a firm quote."
      />

      <section className="section section--tight" aria-label="Booking and contact information">
        <div className="container contact">
          <Reveal className="contact__form">
            <BookingForm />
          </Reveal>

          <aside className="contact__aside" aria-label="Contact details">
            <Reveal className="contact-card" delay={100}>
              <h2 className="label label--gold">Get in touch</h2>
              <ul role="list" className="contact-card__list">
                <li>
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <span className="contact-card__k">Call or text</span>
                    <a href={site.phoneHref}>{site.phone}</a>
                  </div>
                </li>
                <li>
                  <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <span className="contact-card__k">Email</span>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </div>
                </li>
                <li>
                  <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <span className="contact-card__k">Based in</span>
                    <span>{site.location}</span>
                    <span className="muted contact-card__small">{site.addressNote}</span>
                  </div>
                </li>
                <li>
                  <Clock size={18} strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <span className="contact-card__k">Hours</span>
                    <dl className="contact-card__hours">
                      {site.hours.map((h) => (
                        <div key={h.days}>
                          <dt>{h.days}</dt>
                          <dd>{h.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              </ul>
              <p className="note-chip contact-card__note">
                <Info size={14} aria-hidden="true" />
                Placeholder contact details
              </p>
            </Reveal>

            <Reveal className="contact-card" delay={180}>
              <h2 className="label label--gold">What happens next</h2>
              <ol className="next-steps">
                {nextSteps.map((s) => (
                  <li key={s.title}>
                    <strong>{s.title}</strong>
                    <span className="muted">{s.text}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="contact-card" delay={240}>
              <h2 className="label label--gold">Service area</h2>
              <p className="muted contact-card__areas">
                {[...serviceAreas.primary, ...serviceAreas.surrounding].join(', ')}.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
