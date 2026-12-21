import { bookingHref, isExternalHref } from './contact';

/**
 * Where "Book a free 15-min call" goes. Set NEXT_PUBLIC_BOOKING_URL in Vercel
 * (Production + Preview) to the Google Calendar appointment page; until then
 * it falls back to the contact page. NEXT_PUBLIC_* is inlined at build time,
 * so changing it needs a redeploy.
 */
export const BOOKING_HREF = bookingHref(process.env.NEXT_PUBLIC_BOOKING_URL);
export const BOOKING_IS_EXTERNAL = isExternalHref(BOOKING_HREF);
