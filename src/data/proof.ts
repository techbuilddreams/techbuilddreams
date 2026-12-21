import { GOOGLE_BUSINESS_PROFILE } from '../constants';

/**
 * Real, verifiable proof only. Every figure links to where anyone can check it.
 * Re-verify on each release that touches it; update `verifiedOn` when you do.
 */
export const proof = {
  verifiedOn: '2026-12-20',
  google: {
    rating: '5.0',
    reviewCount: 3,
    href: GOOGLE_BUSINESS_PROFILE,
  },
  tablaJaladora: {
    name: 'Tabla Jaladora',
    rating: '4.58',
    ratings: 154,
    installs: '17K',
    href: 'https://play.google.com/store/apps/details?id=com.techbuilddreams.mentorNumbers',
  },
  flexDash: {
    name: 'FlexDash',
    summary: 'live on iOS and Android',
    appStore: 'https://apps.apple.com/app/id6760954589',
    playStore: 'https://play.google.com/store/apps/details?id=com.techbuilddreams.flexhelper',
  },
} as const;

interface PlayStoreStats {
  rating: string;
  ratings: number;
  installs: string;
}

/** One set of figures, said in either language — so /es can't drift from the home page. */
export function playStoreSummary(app: PlayStoreStats, locale: 'en' | 'es'): string {
  return locale === 'es'
    ? `${app.rating}★ · ${app.ratings} calificaciones · ${app.installs} instalaciones en Google Play`
    : `${app.rating}★ · ${app.ratings} ratings · ${app.installs} installs on Google Play`;
}
