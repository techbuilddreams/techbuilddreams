import { describe, it, expect } from 'vitest';
import {
  bookingHref,
  bookingConfigWarning,
  localizedBookingHref,
  submitContact,
  isExternalHref,
  validateContactForm,
  buildContactPayload,
  CONTACT_FALLBACK_HREF,
} from './contact';

describe('bookingHref', () => {
  it('falls back to the contact page when no calendar is configured', () => {
    expect(bookingHref(undefined)).toBe(CONTACT_FALLBACK_HREF);
    expect(bookingHref('')).toBe(CONTACT_FALLBACK_HREF);
    expect(bookingHref('   ')).toBe(CONTACT_FALLBACK_HREF);
  });

  it('accepts a Google Calendar booking page (both URL shapes), trimmed', () => {
    expect(bookingHref(' https://calendar.app.google/AbC123 ')).toBe('https://calendar.app.google/AbC123');
    const long = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1';
    expect(bookingHref(long)).toBe(long);
  });

  it('rejects anything that is not https on an allowed booking host', () => {
    expect(bookingHref('http://calendar.app.google/AbC123')).toBe(CONTACT_FALLBACK_HREF);
    expect(bookingHref('https://evil.example/calendar.app.google')).toBe(CONTACT_FALLBACK_HREF);
    expect(bookingHref('https://calendar.app.google.evil.example/x')).toBe(CONTACT_FALLBACK_HREF);
    expect(bookingHref('javascript:alert(1)')).toBe(CONTACT_FALLBACK_HREF);
    expect(bookingHref('not a url')).toBe(CONTACT_FALLBACK_HREF);
  });
});

describe('isExternalHref', () => {
  it('tells external links from on-site paths', () => {
    expect(isExternalHref('https://calendar.app.google/x')).toBe(true);
    expect(isExternalHref('/contact')).toBe(false);
  });
});

describe('validateContactForm', () => {
  const ok = { name: 'Ana', email: 'ana@example.com', phone: '', message: 'My site is down' };

  it('accepts a complete form with no phone (phone is optional)', () => {
    expect(validateContactForm(ok)).toBeNull();
  });

  it('requires name, email and message, ignoring whitespace-only values', () => {
    expect(validateContactForm({ ...ok, name: '  ' })).toMatch(/required/i);
    expect(validateContactForm({ ...ok, email: '' })).toMatch(/required/i);
    expect(validateContactForm({ ...ok, message: ' \n ' })).toMatch(/required/i);
  });

  it('accepts common US and international phone formats', () => {
    for (const phone of ['(518) 555-0100', '518-555-0100', '+1 518 555 0100', '+1 (809) 555-0100']) {
      expect(validateContactForm({ ...ok, phone })).toBeNull();
    }
  });

  it('rejects a phone that is not a phone number', () => {
    expect(validateContactForm({ ...ok, phone: 'call me' })).toMatch(/phone/i);
    expect(validateContactForm({ ...ok, phone: '12345' })).toMatch(/phone/i);
  });
});

describe('buildContactPayload', () => {
  it('trims fields and includes the phone when given', () => {
    const p = buildContactPayload(
      { name: ' Ana ', email: ' ana@example.com ', phone: ' (518) 555-0100 ', message: ' Hi ' },
      'KEY',
    );
    expect(p).toEqual({
      access_key: 'KEY',
      name: 'Ana',
      email: 'ana@example.com',
      phone: '(518) 555-0100',
      message: 'Hi',
      subject: 'New message from Ana',
    });
  });

  it('omits the phone key when blank', () => {
    const p = buildContactPayload({ name: 'Ana', email: 'a@b.co', phone: '  ', message: 'Hi' }, 'KEY');
    expect(p).not.toHaveProperty('phone');
  });
});

describe('bookingHref — only real booking pages (Rompedor findings 6/S5, 7)', () => {
  it.each([
    'https://evil-google.com/x',
    'https://calendar.google.com/',
    'https://calendar.google.com/calendar/u/0/r',
    'https://calendar.google.com/url?q=https://evil.com',
    'https://calendar.app.google:8443/AbC123',
    'https://evil.com@calendar.app.google/AbC123',
    'https://calendar.app.google/',
  ])('rejects %s', (raw) => {
    expect(bookingHref(raw)).toBe(CONTACT_FALLBACK_HREF);
  });

  it('returns the normalised URL, not the raw string', () => {
    expect(bookingHref(' https://CALENDAR.APP.GOOGLE/AbC123 ')).toBe('https://calendar.app.google/AbC123');
  });
});

describe('bookingConfigWarning — a typo in Vercel must not fail silently', () => {
  it('is quiet when unset or valid', () => {
    expect(bookingConfigWarning(undefined)).toBeNull();
    expect(bookingConfigWarning('https://calendar.app.google/AbC123')).toBeNull();
  });

  it('explains a rejected value', () => {
    expect(bookingConfigWarning('https://calendly.com/me')).toMatch(/NEXT_PUBLIC_BOOKING_URL/);
  });
});

describe('validateContactForm — phone edge cases (Rompedor S4, 8)', () => {
  const ok = { name: 'Ana', email: 'ana@example.com', phone: '', message: 'Hi' };
  it.each(['abc5185550100', '518-555-01OO', '123456', '1234567890123456'])('rejects %s', (phone) => {
    expect(validateContactForm({ ...ok, phone })).toMatch(/phone/i);
  });
  it.each(['5550100', '+1 (518) 555-0100 ext 12', '518-555-0100 x7'])('accepts %s', (phone) => {
    expect(validateContactForm({ ...ok, phone })).toBeNull();
  });
});

describe('buildContactPayload — subject is one line', () => {
  it('strips newlines from the name in the subject', () => {
    const p = buildContactPayload({ name: 'Ana\nBcc: x@y.z', email: 'a@b.co', phone: '', message: 'Hi' }, 'K');
    expect(p.subject).not.toMatch(/[\r\n]/);
  });
});

describe('submitContact — the form flow without React (Rompedor S3)', () => {
  const form = { name: 'Ana', email: 'ana@example.com', phone: '518-555-0100', message: 'Site is down' };
  const okFetch = () => {
    const calls: Array<{ url: string; body: unknown }> = [];
    const fetchImpl = async (url: string, init: { body: string }) => {
      calls.push({ url, body: JSON.parse(init.body) });
      return { json: async () => ({ success: true }) };
    };
    return { calls, fetchImpl };
  };

  it('does not send an invalid form', async () => {
    const { calls, fetchImpl } = okFetch();
    const r = await submitContact({ form: { ...form, message: ' ' }, accessKey: 'K', fetchImpl });
    expect(r.status).toBe('error');
    expect(calls).toHaveLength(0);
  });

  it('does not send without an access key, and says where to email', async () => {
    const { calls, fetchImpl } = okFetch();
    const r = await submitContact({ form, accessKey: undefined, fetchImpl });
    expect(r.status).toBe('error');
    expect(r.message).toContain('info@techbuilddreams.com');
    expect(calls).toHaveLength(0);
  });

  it('sends every field and asks to reset the form on success', async () => {
    const { calls, fetchImpl } = okFetch();
    const r = await submitContact({ form, accessKey: 'K', fetchImpl });
    expect(r).toMatchObject({ status: 'success', resetForm: true });
    expect(calls[0].body).toMatchObject({ name: 'Ana', email: 'ana@example.com', phone: '518-555-0100', message: 'Site is down' });
  });

  it('reports an error when the provider says no, throws, or returns non-JSON', async () => {
    const no = async () => ({ json: async () => ({ success: false }) });
    const boom = async () => { throw new Error('offline'); };
    const html = async () => ({ json: async () => { throw new SyntaxError('Unexpected token <'); } });
    for (const fetchImpl of [no, boom, html]) {
      const r = await submitContact({ form, accessKey: 'K', fetchImpl });
      expect(r).toMatchObject({ status: 'error', resetForm: false });
    }
  });

  it('speaks Spanish when asked', async () => {
    const { fetchImpl } = okFetch();
    const r = await submitContact({ form: { ...form, name: '' }, accessKey: 'K', fetchImpl, locale: 'es' });
    expect(r.message).toMatch(/nombre/i);
  });
});

describe('localizedBookingHref', () => {
  it('keeps a real calendar for every language', () => {
    expect(localizedBookingHref('https://calendar.app.google/AbC', 'es')).toBe('https://calendar.app.google/AbC');
  });
  it('without a calendar, Spanish goes to the Spanish form, English to /contact', () => {
    expect(localizedBookingHref(CONTACT_FALLBACK_HREF, 'es')).toBe('/es#contacto');
    expect(localizedBookingHref(CONTACT_FALLBACK_HREF, 'en')).toBe('/contact');
  });
});
