import { COMPANY_PHONE } from '../constants';
/**
 * Pure contact/booking rules. No env reads; the one I/O dependency (fetch)
 * is injected — the edges (booking.ts, useContactForm) pass values in.
 */

export const CONTACT_FALLBACK_HREF = '/contact';

/**
 * Real Google Calendar booking pages only (exact host, no port, no userinfo):
 *  - https://calendar.app.google/<id>
 *  - https://calendar.google.com/calendar/[u/N/]appointments/...
 * Anything else (the owner's private calendar view, Google's redirector, a
 * look-alike host) is rejected so the button can't point somewhere wrong.
 */
function parseBookingUrl(raw: string | undefined): URL | null {
  const value = raw?.trim();
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.port || url.username || url.password) return null;
  if (url.hostname === 'calendar.app.google') return /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname) ? url : null;
  if (url.hostname === 'calendar.google.com') {
    return /^\/calendar\/(u\/\d+\/)?appointments\/./.test(url.pathname) ? url : null;
  }
  return null;
}

/**
 * The configured booking page, or the contact page when none is configured
 * or the value is not a real booking page. The value comes from an env var,
 * so it is validated like any external input; the normalised URL is returned.
 */
export function bookingHref(raw: string | undefined): string {
  return parseBookingUrl(raw)?.href ?? CONTACT_FALLBACK_HREF;
}

/** Build-time warning for a set-but-rejected value, so a typo isn't silent. */
export function bookingConfigWarning(raw: string | undefined): string | null {
  if (!raw?.trim() || parseBookingUrl(raw)) return null;
  return `NEXT_PUBLIC_BOOKING_URL is set but is not a Google Calendar booking page (https://calendar.app.google/<id> or https://calendar.google.com/calendar/appointments/...). "Book a call" falls back to ${CONTACT_FALLBACK_HREF}.`;
}

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** Without a calendar, Spanish visitors book through the form on /es, not the English page. */
export function localizedBookingHref(configured: string, locale: 'en' | 'es'): string {
  if (isExternalHref(configured) || locale === 'en') return configured;
  return '/es#contacto';
}

export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/** 7–15 digits (E.164 max), the usual separators, and an optional extension. */
function isPlausiblePhone(raw: string): boolean {
  const phone = raw.replace(/\s*(?:ext\.?|x)\s*\d{1,6}$/i, '');
  if (!/^\+?[\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export type FormLocale = 'en' | 'es';

const CONTACT_EMAIL = 'info@techbuilddreams.com';

const MESSAGES = {
  en: {
    required: 'Please fill in your name, email, and message (required).',
    phone: 'That phone number doesn’t look right. Leave it blank if you prefer email.',
    notConfigured: `Contact form is not configured. Please email us directly at ${CONTACT_EMAIL}`,
    failed: `Something went wrong. Please email us directly at ${CONTACT_EMAIL}`,
    sent: 'Thank you! We’ve received your message and will respond within 24 hours.',
  },
  es: {
    required: 'Por favor escribe tu nombre, email y mensaje (obligatorios).',
    phone: 'Ese número de teléfono no parece correcto. Déjalo en blanco si prefieres email.',
    notConfigured: `El formulario no está configurado. Escríbenos directo a ${CONTACT_EMAIL}`,
    failed: `Algo salió mal. Escríbenos directo a ${CONTACT_EMAIL}`,
    sent: '¡Gracias! Recibimos tu mensaje y te respondemos en menos de 24 horas.',
  },
} as const;

/** Returns a user-facing error message, or null when the form can be sent. */
export function validateContactForm(form: ContactFields, locale: FormLocale = 'en'): string | null {
  const m = MESSAGES[locale];
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return m.required;
  const phone = form.phone.trim();
  if (phone && !isPlausiblePhone(phone)) return m.phone;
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
    subject: `New message from ${name.replace(/[\r\n]+/g, ' ')}`,
  };
}

export const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

type FetchLike = (
  url: string,
  init: { method: string; headers: Record<string, string>; body: string },
) => Promise<{ json: () => Promise<unknown> }>;

export interface SubmitResult {
  status: 'success' | 'error';
  message: string;
  resetForm: boolean;
}

/**
 * The whole send flow, with fetch injected so it is testable without React.
 * Never throws: every failure becomes an error result with the email fallback.
 */
export async function submitContact(args: {
  form: ContactFields;
  accessKey: string | undefined;
  fetchImpl: FetchLike;
  locale?: FormLocale;
}): Promise<SubmitResult> {
  const locale = args.locale ?? 'en';
  const m = MESSAGES[locale];
  const invalid = validateContactForm(args.form, locale);
  if (invalid) return { status: 'error', message: invalid, resetForm: false };
  if (!args.accessKey) return { status: 'error', message: m.notConfigured, resetForm: false };
  try {
    const response = await args.fetchImpl(WEB3FORMS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildContactPayload(args.form, args.accessKey)),
    });
    const result = (await response.json()) as { success?: boolean } | null;
    if (result?.success) return { status: 'success', message: m.sent, resetForm: true };
  } catch {
    // network error or a non-JSON body: fall through to the error result
  }
  return { status: 'error', message: m.failed, resetForm: false };
}

/**
 * WhatsApp click-to-chat on the same number as Google and the site (one NAP).
 * wa.me wants digits only, country code included. The opener is pre-filled so
 * the first message is never blank — the visitor just finishes the sentence.
 */
export function whatsappHref(locale: 'en' | 'es'): string {
  const digits = COMPANY_PHONE.replace(/\D/g, '');
  const text =
    locale === 'es'
      ? 'Hola, vi la página de Tech Build Dreams y necesito ayuda con: '
      : 'Hi, I found Tech Build Dreams online and I need help with: ';
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
