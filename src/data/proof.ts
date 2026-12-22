import { GOOGLE_BUSINESS_PROFILE } from '../constants';

/**
 * Real, verifiable proof only. Every figure links to where anyone can check it.
 * Re-verify on each release that touches it; update `verifiedOn` when you do.
 */
export const proof = {
  verifiedOn: '2026-12-21',
  google: {
    rating: '5.0',
    reviewCount: 3,
    href: GOOGLE_BUSINESS_PROFILE,
  },
  // Figures as the PUBLIC Play listing shows them (en_US), so a visitor who clicks sees the
  // same numbers. Play Console figures (all installs) are higher but nobody can check them.
  tablaJaladora: {
    name: 'Tabla Jaladora',
    rating: '4.4',
    ratings: 157,
    installs: '10K+',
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
    ? `${app.rating}★ · ${app.ratings} reseñas · ${app.installs} descargas en Google Play`
    : `${app.rating}★ · ${app.ratings} reviews · ${app.installs} downloads on Google Play`;
}

export interface GoogleReview {
  author: string;
  /** Verbatim from the public Google Business Profile — never edited, never translated. */
  text: string;
  lang: 'en' | 'es';
}

/**
 * Client reviews shown on the home page, copied word for word from the Google profile
 * (read 2026-12-21). Only real clients: a review from a possible relative is left out
 * (FTC rule on insider reviews) — it still counts in `google.reviewCount`.
 * No Review/AggregateRating schema: Google treats a business's reviews of itself on its
 * own site as self-serving and not eligible for stars.
 */
export const googleReviews: readonly GoogleReview[] = [
  {
    author: 'Israel Roman',
    lang: 'en',
    text: 'TECH BUILD DREAMS LLC did an amazing job on my website. Real easy to work with, kept it professional, and delivered exactly what I was looking for. The site came out clean, modern, and better than I expected. Definitely someone you can trust. Highly recommend if you need a website done right.',
  },
  {
    author: 'Emilio Yang',
    lang: 'es',
    text: 'Excelente experiencia trabajando con TECH BUILD DREAMS LLC. Se destacan por su profesionalismo, responsabilidad y compromiso con la calidad. Ofrecen un servicio confiable, mantienen una buena comunicación y demuestran dedicación en cada detalle. Sin duda, una empresa que recomiendo por su excelente trabajo y atención. ¡Muchos éxitos y que continúen creciendo!',
  },
];
