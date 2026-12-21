import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import CapitalRegionPage, { metadata } from './page';
import { BOOKING_HREF } from '@/lib/booking';
import { COMPANY_PHONE, GOOGLE_BUSINESS_PROFILE } from '@/constants';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<CapitalRegionPage />);

describe('/capital-region', () => {
  it('fits title/description limits and is canonical + in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe('/capital-region');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/capital-region');
  });

  it('is unmistakably local: H1 names the region, the three cities appear', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toMatch(/Capital Region/);
    for (const city of ['Troy', 'Albany', 'Schenectady']) expect(html).toContain(city);
  });

  it('shows prices, real Google proof, and both ways to reach us', () => {
    expect(html).toContain('$500');
    expect(html).not.toContain('$100');
    expect(html).toContain(`href="${GOOGLE_BUSINESS_PROFILE}"`);
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });

  it('does not publish a street address the owner has not confirmed', () => {
    expect(html).not.toMatch(/\d+\s+\w+\s+(St|Street|Ave|Avenue|Blvd|Rd|Road)\b/);
  });
});
