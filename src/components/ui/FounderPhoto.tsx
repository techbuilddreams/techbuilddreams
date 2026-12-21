import React from 'react';
import Image from 'next/image';
import { business } from '../../data/business';

const ALT = {
  en: 'Shender Ramos, founder of Tech Build Dreams, at his desk',
  es: 'Shender Ramos, fundador de Tech Build Dreams, en su escritorio',
} as const;

/** The founder's real photo, shared by the English card and /es so they can't drift. */
export const FounderPhoto: React.FC<{ locale?: 'en' | 'es' }> = ({ locale = 'en' }) => (
  <Image
    src={business.founder.photo}
    alt={ALT[locale]}
    width={480}
    height={480}
    sizes="112px"
    className="w-28 h-28 rounded-2xl object-cover mb-6"
  />
);
