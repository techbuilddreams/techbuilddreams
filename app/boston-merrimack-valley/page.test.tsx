import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import BostonPage, { metadata } from './page';
import { BOOKING_HREF } from '@/lib/booking';
import { localizedBookingHref, whatsappHref } from '@/lib/contact';
import { COMPANY_PHONE, GOOGLE_BUSINESS_PROFILE } from '@/constants';
import { regionCities } from '@/data/business';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<BostonPage />);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&rsquo;/g, "'");

function jsonLd(type: string): Record<string, unknown> | undefined {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map((m) => JSON.parse(m[1]))
    .find((j) => j['@type'] === type);
}

/** Owner facts 2026-12-21: grew up in Lawrence, NECC, family in Lawrence and Boston, there twice a month. */
describe('/boston-merrimack-valley', () => {
  it('fits title/description limits and is canonical + in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.title)).toMatch(/Boston/);
    expect(String(metadata.title)).toMatch(/Merrimack Valley/);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(String(metadata.description)).toMatch(/Lawrence/);
    expect(metadata.alternates?.canonical).toBe('/boston-merrimack-valley');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/boston-merrimack-valley');
  });

  it('H1 names the region and every region city appears', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toMatch(/Boston|Merrimack Valley/);
    for (const city of regionCities('boston-merrimack-valley')) expect(html).toContain(city);
  });

  // No doorway page: the content only the founder can say.
  it('tells the true local story without claiming a home base', () => {
    expect(text).toMatch(/grew up in Lawrence/);
    expect(text).toContain('Northern Essex Community College');
    expect(text).toMatch(/twice a month/);
    expect(text).not.toMatch(/based in|located in|office in|con base en/i);
  });

  it('carries a real Spanish section, marked as Spanish, with Spanish contact routes', () => {
    const es = html.match(/<section[^>]*lang="es"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    expect(es).toMatch(/crecí en Lawrence/);
    expect(es).toContain(`href="${whatsappHref('es').replace(/&/g, '&amp;')}"`);
    expect(es).toContain(`href="${localizedBookingHref(BOOKING_HREF, 'es').replace(/&/g, '&amp;')}"`);
  });

  it('has no hreflang (one bilingual page, no /es pair)', () => {
    expect(metadata.alternates?.languages).toBeUndefined();
  });

  it('declares a Service serving the Massachusetts region only', () => {
    const service = jsonLd('Service');
    const cities = (service?.areaServed as Array<{ name: string }>).map((a) => a.name);
    expect(cities).toEqual(regionCities('boston-merrimack-valley'));
    expect(JSON.stringify(service)).toContain('Massachusetts');
    expect(JSON.stringify(service)).not.toContain('United States');
  });

  it('shows the price, real Google proof, and every way to reach us', () => {
    expect(html).toContain('$500');
    expect(html).toContain(`href="${GOOGLE_BUSINESS_PROFILE}"`);
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });
});
