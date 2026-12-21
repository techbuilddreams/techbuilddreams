import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import BronxPage, { metadata } from './page';
import { BOOKING_HREF } from '@/lib/booking';
import { localizedBookingHref, whatsappHref } from '@/lib/contact';
import { COMPANY_PHONE, GOOGLE_BUSINESS_PROFILE } from '@/constants';
import { regionCities } from '@/data/business';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<BronxPage />);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&rsquo;/g, "'");

function jsonLd(type: string): Record<string, unknown> | undefined {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map((m) => JSON.parse(m[1]))
    .find((j) => j['@type'] === type);
}

/** Owner facts 2026-12-21: Triple I Roadside Services (Bronx) is a nameable client; we built and launched its first website. Visit frequency unknown. */
describe('/bronx-westchester', () => {
  it('fits title/description limits and is canonical + in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.title)).toMatch(/Bronx/);
    expect(String(metadata.title)).toMatch(/Westchester/);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(String(metadata.description)).toMatch(/Bronx/);
    expect(metadata.alternates?.canonical).toBe('/bronx-westchester');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/bronx-westchester');
  });

  it('H1 names the region and every region city appears', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toMatch(/Bronx|Westchester/);
    for (const city of regionCities('bronx-westchester')) expect(html).toContain(city);
  });

  // No doorway page: the content only we have is the named client.
  it('cites Triple I as a client and links our case study, not their live site', () => {
    expect(text).toContain('Triple I Roadside Services');
    expect(html).toContain('href="/portfolio/triple-i-roadside"');
    expect(html).not.toContain('tripleiroadsideservices.com');
  });

  // Owner fact 2026-12-21: in the Bronx in person at least once a month. Claim exactly that, never more.
  it('states the real visit cadence (at least once a month) and nothing bigger; no home base', () => {
    expect(text).not.toMatch(/based in|located in|office in|con base en/i);
    expect(text).toMatch(/at least once a month/i);
    expect(text).toMatch(/al menos una vez al mes/i);
    expect(text).not.toMatch(/twice a month|times a month|veces al mes|every week|cada semana/i);
  });

  it('carries a real Spanish section, marked as Spanish, with Spanish contact routes', () => {
    const es = html.match(/<section[^>]*lang="es"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    expect(es).toMatch(/Triple I/);
    expect(es).toContain(`href="${whatsappHref('es').replace(/&/g, '&amp;')}"`);
    expect(es).toContain(`href="${localizedBookingHref(BOOKING_HREF, 'es').replace(/&/g, '&amp;')}"`);
  });

  it('has no hreflang (one bilingual page, no /es pair)', () => {
    expect(metadata.alternates?.languages).toBeUndefined();
  });

  it('declares a Service serving the Bronx & Westchester cities only', () => {
    const service = jsonLd('Service');
    const cities = (service?.areaServed as Array<{ name: string }>).map((a) => a.name);
    expect(cities).toEqual(regionCities('bronx-westchester'));
    expect(JSON.stringify(service)).toContain('New York');
    expect(JSON.stringify(service)).not.toContain('United States');
  });

  it('shows the price, real Google proof, and every way to reach us', () => {
    expect(html).toContain('$500');
    expect(html).toContain(`href="${GOOGLE_BUSINESS_PROFILE}"`);
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });
});
