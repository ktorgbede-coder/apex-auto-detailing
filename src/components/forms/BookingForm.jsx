import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CircleAlert, CircleCheck, Info, RotateCcw } from 'lucide-react';
import Field from './Field.jsx';
import Button from '../ui/Button.jsx';
import { services } from '../../data/services.js';
import { site } from '../../data/site.js';
import {
  formatDisplayDate,
  formatPhone,
  getDateBounds,
  MESSAGE_MAX,
  validateAll,
  validateField,
} from '../../lib/validation.js';
import './BookingForm.css';

const EMPTY = { name: '', email: '', phone: '', vehicle: '', service: '', date: '', message: '' };

const LABELS = {
  name: 'Full name',
  email: 'Email',
  phone: 'Phone number',
  vehicle: 'Vehicle make & model',
  service: 'Desired service',
  date: 'Preferred date',
  message: 'Additional information',
};

const NOT_SURE = 'not-sure';

const serviceName = (slug) =>
  slug === NOT_SURE ? 'Not sure yet, please recommend one' : services.find((s) => s.slug === slug)?.name ?? '';

const FORM_NAME = 'booking'; // must match the hidden registration form in index.html

// Netlify Forms only exists on the deployed site, so local dev never sends.
const IS_DEV = import.meta.env.DEV;

/** Posts a booking to Netlify Forms, which stores it and emails the site owner. */
async function sendBooking(values) {
  const service = serviceName(values.service);
  const body = new URLSearchParams({
    'form-name': FORM_NAME,
    subject: `New booking request: ${service} for ${values.name.trim()}`,
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone,
    vehicle: values.vehicle.trim(),
    service,
    date: formatDisplayDate(values.date),
    message: values.message.trim(),
    'bot-field': '',
  });

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  if (!response.ok) throw new Error(`Booking submission failed (HTTP ${response.status})`);
}

/**
 * Booking request form.
 *
 * Validation strategy (a "reward early, punish late" pattern):
 *  - a field is first checked when the user leaves it (blur), not while typing
 *  - once a field has shown an error, it re-validates on every keystroke so
 *    the message disappears as soon as it is fixed
 *  - on submit, every field is checked; an error summary receives focus
 *
 * Delivery: valid requests are sent to Netlify Forms, which emails them to the
 * address set in the Netlify dashboard (never in this public code). See
 * README → "How booking requests are delivered".
 */
export default function BookingForm() {
  const [params] = useSearchParams();

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  // 'idle' | 'error' (validation) | 'submitting' | 'failed' (network/server) | 'success'
  const [status, setStatus] = useState('idle');
  const [submitted, setSubmitted] = useState(null);

  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const failedRef = useRef(null);
  const honeypotRef = useRef(null);
  const formRef = useRef(null);
  // Date limits and the ?service= preselection depend on "today" and the URL,
  // which differ between the build-time prerender and the visitor's browser,
  // so they are applied after hydration to avoid a mismatch.
  const [bounds, setBounds] = useState({ min: undefined, max: undefined });
  const serviceParam = params.get('service');
  useEffect(() => setBounds(getDateBounds()), []);
  useEffect(() => {
    if (services.some((s) => s.slug === serviceParam)) {
      setValues((v) => ({ ...v, service: serviceParam }));
    }
  }, [serviceParam]);

  const update = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
    }
  };

  const handleChange = (event) => update(event.target.name, event.target.value);

  const handleBlur = (event) => {
    const { name } = event.target;
    let { value } = event.target;
    if (name === 'phone') {
      value = formatPhone(value);
      setValues((v) => ({ ...v, phone: value }));
    }
    // Don't flag an untouched, empty optional field or a field the user only tabbed past.
    if (!value && !touched[name]) return;
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return; // ignore double clicks
    const found = validateAll(values);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus('error');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const clean = { ...values, phone: formatPhone(values.phone) };
    // Spam bots fill every field, including the hidden honeypot: pretend success, send nothing.
    const isBot = Boolean(honeypotRef.current?.value);

    setStatus('submitting');
    try {
      if (!IS_DEV && !isBot) await sendBooking(clean);
      setSubmitted(clean);
      setStatus('success');
      requestAnimationFrame(() => {
        successRef.current?.focus();
        successRef.current?.scrollIntoView({ block: 'center' });
      });
    } catch (error) {
      console.error(error);
      setStatus('failed');
      requestAnimationFrame(() => failedRef.current?.focus());
    }
  };

  const handleReset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setSubmitted(null);
    setStatus('idle');
    requestAnimationFrame(() => document.getElementById('name')?.focus());
  };

  const jumpTo = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    el?.focus();
    el?.scrollIntoView({ block: 'center' });
  };

  const errorList = Object.entries(errors).filter(([, msg]) => msg);

  /* ---- Success state ------------------------------------------------- */
  if (status === 'success' && submitted) {
    return (
      <div className="form-success" ref={successRef} tabIndex={-1} aria-labelledby="success-title">
        <span className="form-success__icon" aria-hidden="true">
          <CircleCheck size={30} strokeWidth={1.5} />
        </span>
        <h2 id="success-title" className="display h-sm">
          Request sent, {submitted.name.trim().split(' ')[0]}.
        </h2>
        <p className="muted">
          Thanks, we’ve received your booking request. We’ll reply within one business day to confirm your
          appointment time and quote. Nothing is booked until we confirm.
        </p>
        {IS_DEV && (
          <p className="form-success__demo">
            <Info size={16} aria-hidden="true" />
            <span>
              <strong>Local development:</strong> Netlify Forms only works on the deployed site, so{' '}
              <strong>this request was not sent.</strong>
            </span>
          </p>
        )}

        <h3 className="label label--gold">Request summary</h3>
        <dl className="form-success__summary">
          {['name', 'email', 'phone', 'vehicle', 'service', 'date', 'message'].map((key) => {
            if (key === 'message' && !submitted.message.trim()) return null;
            const display =
              key === 'service' ? serviceName(submitted.service) : key === 'date' ? formatDisplayDate(submitted.date) : submitted[key];
            return (
              <div key={key}>
                <dt>{LABELS[key]}</dt>
                <dd>{display}</dd>
              </div>
            );
          })}
        </dl>

        <div className="form-success__actions">
          <Button onClick={handleReset} variant="outline" icon={RotateCcw}>
            Start a new request
          </Button>
          <Button to="/services" variant="link">
            Browse services
          </Button>
        </div>
      </div>
    );
  }

  /* ---- Form ------------------------------------------------------------ */
  return (
    <form
      ref={formRef}
      name={FORM_NAME}
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-title"
      aria-busy={status === 'submitting'}
    >
      <div className="booking-form__head">
        <h2 id="booking-title" className="display h-sm">
          Request an appointment
        </h2>
        <p className="muted booking-form__intro">
          All fields are required unless marked optional. We’ll confirm availability and a firm quote before anything is
          booked.
        </p>
      </div>

      {/* Honeypot: hidden from people and assistive tech, but bots fill it in. */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="bot-field">Leave this field empty</label>
        <input ref={honeypotRef} id="bot-field" name="bot-field" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && errorList.length > 0 && (
        <div className="form-errors" ref={summaryRef} tabIndex={-1} role="alert" aria-labelledby="errors-title">
          <h3 id="errors-title" className="form-errors__title">
            <CircleAlert size={18} aria-hidden="true" />
            Please fix {errorList.length === 1 ? '1 field' : `${errorList.length} fields`} before sending
          </h3>
          <ul>
            {errorList.map(([name, msg]) => (
              <li key={name}>
                <a href={`#${name}`} onClick={(e) => jumpTo(e, name)}>
                  {LABELS[name]}: {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="booking-form__grid">
        <Field id="name" label={LABELS.name} error={touched.name && errors.name}>
          {(aria) => (
            <input
              {...aria}
              className="input"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </Field>

        <Field id="email" label={LABELS.email} error={touched.email && errors.email}>
          {(aria) => (
            <input
              {...aria}
              className="input"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </Field>

        <Field id="phone" label={LABELS.phone} hint="US number. We’ll text to confirm." error={touched.phone && errors.phone}>
          {(aria) => (
            <input
              {...aria}
              className="input"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </Field>

        <Field
          id="vehicle"
          label={LABELS.vehicle}
          hint="Year is helpful, for example 2022 Porsche 911."
          error={touched.vehicle && errors.vehicle}
        >
          {(aria) => (
            <input
              {...aria}
              className="input"
              type="text"
              autoComplete="off"
              required
              value={values.vehicle}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </Field>

        <Field id="service" label={LABELS.service} error={touched.service && errors.service}>
          {(aria) => (
            <select
              {...aria}
              className="input select"
              required
              value={values.service}
              onChange={(e) => {
                handleChange(e);
                setTouched((t) => ({ ...t, service: true }));
                setErrors((er) => ({ ...er, service: validateField('service', e.target.value) }));
              }}
              onBlur={handleBlur}
            >
              <option value="" disabled>
                Select a service…
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
              <option value={NOT_SURE}>Not sure yet, recommend one</option>
            </select>
          )}
        </Field>

        <Field id="date" label={LABELS.date} hint="Monday to Saturday. We’ll confirm the exact time." error={touched.date && errors.date}>
          {(aria) => (
            <input
              {...aria}
              className="input"
              type="date"
              min={bounds.min}
              max={bounds.max}
              required
              value={values.date}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}
        </Field>

        <Field
          id="message"
          label={LABELS.message}
          optional
          hint="Condition notes, location type (driveway, garage, office) or questions."
          error={touched.message && errors.message}
          className="field--full"
        >
          {(aria) => (
            <>
              <textarea
                {...aria}
                className="input textarea"
                rows={5}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <p className={`field__count ${values.message.length > MESSAGE_MAX ? 'is-over' : ''}`} aria-live="polite">
                {values.message.length} / {MESSAGE_MAX}
              </p>
            </>
          )}
        </Field>
      </div>

      {status === 'failed' && (
        <div className="form-errors" ref={failedRef} tabIndex={-1} role="alert" aria-labelledby="failed-title">
          <h3 id="failed-title" className="form-errors__title">
            <CircleAlert size={18} aria-hidden="true" />
            Your request couldn’t be sent
          </h3>
          <p className="form-errors__text">
            Nothing was lost: your details are still filled in. Check your connection and try again, or call{' '}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      )}

      <div className="booking-form__submit">
        <Button type="submit" block arrow={status !== 'submitting'} disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : status === 'failed' ? 'Try again' : 'Request booking'}
        </Button>
        <p className="label booking-form__privacy">Your details are only used to respond to this request.</p>
      </div>
    </form>
  );
}
