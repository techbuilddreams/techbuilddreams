export type Locale = 'en' | 'es';

/** Spanish lives under /es only. */
export function localeFromPath(pathname: string | null | undefined): Locale {
  return pathname === '/es' || pathname?.startsWith('/es/') ? 'es' : 'en';
}

export function actionBarLabels(locale: Locale): { call: string; book: string } {
  return locale === 'es'
    ? { call: 'Llamar', book: 'Agenda una llamada gratis' }
    : { call: 'Call', book: 'Book a free 15-min call' };
}
