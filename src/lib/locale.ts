export type Locale = 'en' | 'es';

/** Spanish lives under /es only. */
export function localeFromPath(pathname: string | null | undefined): Locale {
  return pathname === '/es' || pathname?.startsWith('/es/') ? 'es' : 'en';
}

export function actionBarLabels(locale: Locale): { call: string; book: string; whatsapp: string } {
  return locale === 'es'
    ? { call: 'Llamar', book: 'Agendar llamada', whatsapp: 'WhatsApp' }
    : { call: 'Call', book: 'Book a call', whatsapp: 'WhatsApp' };
}
