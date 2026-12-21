import { describe, it, expect } from 'vitest';
import {
  bookingHref,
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
