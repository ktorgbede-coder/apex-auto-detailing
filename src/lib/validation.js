/**
 * Booking form validation: pure functions, so they're easy to unit test and
 * reuse if a backend is added later.
 * Messages say what to do, not just what went wrong (WCAG 3.3.3 Error Suggestion).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const digitsOnly = (value) => value.replace(/\D/g, '');

/** "9545550123" → "(954) 555-0123". Leaves anything else as typed. */
export function formatPhone(value) {
  let d = digitsOnly(value);
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  if (d.length !== 10) return value;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

/** Local-time YYYY-MM-DD (toISOString would shift to UTC and can be off by a day). */
export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Bookable window: tomorrow through 12 months from today. */
export function getDateBounds(today = new Date()) {
  const min = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const max = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
  return { min: toISODate(min), max: toISODate(max) };
}

export function formatDisplayDate(iso) {
  if (!iso) return '';
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export const MESSAGE_MAX = 1000;

export function validateField(name, rawValue) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : rawValue;

  switch (name) {
    case 'name':
      if (!value) return 'Enter your full name.';
      if (value.length < 2) return 'Your name must be at least 2 characters.';
      return '';

    case 'email':
      if (!value) return 'Enter your email address.';
      if (!EMAIL_RE.test(value)) return 'Enter an email address in the format name@example.com.';
      return '';

    case 'phone': {
      if (!value) return 'Enter your phone number.';
      const d = digitsOnly(value);
      if (!(d.length === 10 || (d.length === 11 && d.startsWith('1')))) {
        return 'Enter a 10-digit US phone number, for example (954) 555-0123.';
      }
      return '';
    }

    case 'vehicle':
      if (!value) return 'Enter your vehicle’s make and model.';
      if (value.length < 3) return 'Include both the make and model, for example “BMW X5”.';
      return '';

    case 'service':
      return value ? '' : 'Choose a service, or select “Not sure yet”.';

    case 'date': {
      if (!value) return 'Choose a preferred appointment date.';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Enter the date in the format MM/DD/YYYY.';
      const { min, max } = getDateBounds();
      if (value < min) return 'Choose a date from tomorrow onward.';
      if (value > max) return 'Choose a date within the next 12 months.';
      if (new Date(`${value}T12:00:00`).getDay() === 0) {
        return 'We’re closed on Sundays. Please choose a day from Monday to Saturday.';
      }
      return '';
    }

    case 'message':
      return rawValue.length > MESSAGE_MAX ? `Keep additional information under ${MESSAGE_MAX} characters.` : '';

    default:
      return '';
  }
}

export function validateAll(values) {
  return Object.keys(values).reduce((errors, name) => {
    const error = validateField(name, values[name]);
    if (error) errors[name] = error;
    return errors;
  }, {});
}
