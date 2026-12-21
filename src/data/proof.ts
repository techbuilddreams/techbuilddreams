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
    summary: '4.58★ · 154 ratings · 17K installs on Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.techbuilddreams.mentorNumbers',
  },
  flexDash: {
    name: 'FlexDash',
    summary: 'live on iOS and Android',
    appStore: 'https://apps.apple.com/app/id6760954589',
    playStore: 'https://play.google.com/store/apps/details?id=com.techbuilddreams.flexhelper',
  },
} as const;
