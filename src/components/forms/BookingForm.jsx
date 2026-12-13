import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CircleAlert, CircleCheck, Info, RotateCcw } from 'lucide-react';
import Field from './Field.jsx';
import Button from '../ui/Button.jsx';
import { services } from '../../data/services.js';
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

/**
 * Booking request form.
 *
 * Validation strategy (a "reward early, punish late" pattern):
 *  - a field is first checked when the user leaves it (blur), not while typing
 *  - once a field has shown an error, it re-validates on every keystroke so
 *    the message disappears as soon as it is fixed
 *  - on submit, every field is checked; an error summary receives focus
 *
 * IMPORTANT: there is no backend. A valid submission shows a clear
 * demo-mode confirmation and nothing is transmitted. See README → "Connecting
 * a real form backend" for free options (Netlify Forms, Formspree).
 */
export default function BookingForm() {
  const [params] = useSearchParams();
  const preselected = services.some((s) => s.slug === params.get('service')) ? params.get('service') : '';

  const [values, setValues] = useState({ ...EMPTY, service: preselected });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'success'
  const [submitted, setSubmitted] = useState(null);

  const summaryRef = useRef(null);
  const successRef = useRef(null);
  const formRef = useRef(null);
  const bounds = useMemo(() => getDateBounds(), []);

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

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateAll(values);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus('error');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setSubmitted({ ...values, phone: formatPhone(values.phone) });
    setStatus('success');
    requestAnimationFrame(() => {
      successRef.current?.focus();
      successRef.current?.scrollIntoView({ block: 'center' });
    });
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
          Request ready, {submitted.name.split(' ')[0]}.
        </h2>
        <p className="form-success__demo">
          <Info size={16} aria-hidden="true" />
          <span>
            <strong>Demo mode:</strong> this portfolio site isn’t connected to a booking system, so{' '}
            <strong>nothing was sent and no appointment has been booked.</strong> On a live site, Apex would receive
            this request and reply within one business day.
          </span>
        </p>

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
    <form ref={formRef} className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="booking-title">
      <div className="booking-form__head">
        <h2 id="booking-title" className="display h-sm">
          Request an appointment
        </h2>
        <p className="muted booking-form__intro">
          All fields are required unless marked optional. We’ll confirm availability and a firm quote before anything is
          booked.
        </p>
        <p className="note-chip">
          <Info size={14} aria-hidden="true" />
          Demo form: validated in your browser, not sent anywhere
        </p>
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

      <div className="booking-form__submit">
        <Button type="submit" block>
          Request booking
        </Button>
        <p className="label booking-form__privacy">Your details are only used to respond to this request.</p>
      </div>
    </form>
  );
}
