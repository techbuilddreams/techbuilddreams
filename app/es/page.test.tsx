import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import SpanishPage, { metadata } from './page';
import { metadata as rootMetadata } from '../layout';
import { metadata as homeMetadata } from '../page';
import { BOOKING_HREF } from '@/lib/booking';
import { COMPANY_PHONE, GOOGLE_BUSINESS_PROFILE } from '@/constants';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<SpanishPage />);

describe('/es', () => {
  it('declares Spanish content for the page body', () => {
    expect(html).toMatch(/^<div lang="es"/);
  });

  it('fits title/description limits, is canonical and in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe('/es');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/es');
  });

  it('links English and Spanish both ways with hreflang (only now that /es exists)', () => {
    expect(metadata.alternates?.languages).toMatchObject({ en: '/', es: '/es' });
    expect(rootMetadata.alternates?.languages).toMatchObject({ en: '/', es: '/es' });
    // Home sets its own `alternates`, which REPLACES the root's — so it must repeat them.
    expect(homeMetadata.alternates?.languages).toMatchObject({ en: '/', es: '/es' });
  });

  it('has a Spanish H1 and Spanish CTAs to the same booking and phone', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toContain('Que tu negocio aparezca en Google');
    expect(html).toContain('Agenda una llamada gratis de 15 min');
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });

  it('uses the same price anchors and real proof', () => {
    expect(html).toContain('USD 500');
    expect(html).toContain('USD 100');
    expect(html).toContain(`href="${GOOGLE_BUSINESS_PROFILE}"`);
  });

  it('never promises a fixed price and does not offer unconfirmed references', () => {
    expect(html).not.toMatch(/precio fijo/i);
    expect(html).not.toMatch(/pídelo en la llamada/i);
  });
});
