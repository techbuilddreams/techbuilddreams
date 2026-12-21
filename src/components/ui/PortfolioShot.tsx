import React from 'react';
import type { Customer } from '../../types';

/**
 * Homepage screenshots of each live project, captured 1440x810 from the real
 * site and saved as WebP at 1200w + 640w under public/images/portfolio/<slug>.
 * Plain <img> (not next/image): the files are already sized and compressed, so
 * Vercel's per-image optimisation would only add cost.
 */
export const SHOT_WIDTH = 1200;
export const SHOT_HEIGHT = 675;

export function portfolioShot(customer: Pick<Customer, 'slug' | 'name'>) {
  const base = `/images/portfolio/${customer.slug}`;
  return {
    src: `${base}.webp`,
    srcSmall: `${base}-640.webp`,
    alt: `${customer.name} homepage screenshot`,
  };
}

export const PortfolioShot: React.FC<{ customer: Pick<Customer, 'slug' | 'name'>; className?: string }> = ({
  customer,
  className = '',
}) => {
  const shot = portfolioShot(customer);
  return (
    <img
      src={shot.src}
      srcSet={`${shot.srcSmall} 640w, ${shot.src} ${SHOT_WIDTH}w`}
      sizes="(min-width: 768px) 50vw, 100vw"
      alt={shot.alt}
      width={SHOT_WIDTH}
      height={SHOT_HEIGHT}
      loading="lazy"
      decoding="async"
      className={`w-full h-auto aspect-video object-cover object-top rounded-lg border border-gray-200 ${className}`}
    />
  );
};
