/**
 * Pure contact/booking rules. No I/O, no env reads — the edges (booking.ts,
 * useContactForm) pass values in.
 */

export const CONTACT_FALLBACK_HREF = '/contact';

/** Hosts allowed behind "Book a free 15-min call". Exact-match only. */
const BOOKING_HOSTS = new Set(['calendar.app.google', 'calendar.google.com']);

/**
 * The configured booking page, or the contact page when none is configured
 * or the value is not an https URL on an allowed booking host. The value
 * comes from an env var, so it is validated like any external input.
 */
export function bookingHref(raw: string | undefined): string {
  const value = raw?.trim();
  if (!value) return CONTACT_FALLBACK_HREF;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return CONTACT_FALLBACK_HREF;
  }
  if (url.protocol !== 'https:' || !BOOKING_HOSTS.has(url.hostname)) return CONTACT_FALLBACK_HREF;
  return value;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/** 7–15 digits (E.164 max), allowing the usual separators. */
function isPlausiblePhone(phone: string): boolean {
  if (!/^\+?[\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

/** Returns a user-facing error message, or null when the form can be sent. */
export function validateContactForm(form: ContactFields): string | null {
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    return 'Please fill in your name, email, and message (required).';
  }
  const phone = form.phone.trim();
  if (phone && !isPlausiblePhone(phone)) {
    return 'That phone number doesn’t look right. Leave it blank if you prefer email.';
  }
  return null;
}

export function buildContactPayload(form: ContactFields, accessKey: string) {
  const name = form.name.trim();
  const phone = form.phone.trim();
  return {
    access_key: accessKey,
    name,
    email: form.email.trim(),
    ...(phone ? { phone } : {}),
    message: form.message.trim(),
    subject: `New message from ${name}`,
  };
}
