import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import CapitalRegionPage, { metadata } from './page';
import { BOOKING_HREF } from '@/lib/booking';
import { COMPANY_PHONE, GOOGLE_BUSINESS_PROFILE } from '@/constants';
import { capitalRegionAudit as audit } from '@/data/capitalRegionAudit';
import { regionCities } from '@/data/business';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<CapitalRegionPage />);

function jsonLd(type: string): Record<string, unknown> | undefined {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map((m) => JSON.parse(m[1]))
    .find((j) => j['@type'] === type);
}

describe('/capital-region', () => {
  it('fits title/description limits and is canonical + in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe('/capital-region');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/capital-region');
  });

  // Plan row 6: the page becomes the region's web-design hub.
  it('targets "web design" with the price in the title', () => {
    expect(String(metadata.title)).toMatch(/Capital Region Web Design/);
    expect(String(metadata.title)).toContain('$500');
  });

  it('is unmistakably local: H1 names the region, every region city appears', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toMatch(/Capital Region/);
    for (const city of regionCities('capital-region')) expect(html).toContain(city);
  });

  // No doorway page: it carries data only we have.
  it('shows the 89-business audit and links to the full write-up', () => {
    expect(html).toContain(`${audit.checked}`);
    for (const f of audit.findings) expect(html).toContain(`>${f.count}<`);
    expect(html).toContain(`href="/blog/${audit.postSlug}"`);
  });

  it('declares a web-design Service serving the Capital Region only', () => {
    const service = jsonLd('Service');
    const cities = (service?.areaServed as Array<{ name: string }>).map((a) => a.name);
    expect(cities).toEqual(regionCities('capital-region'));
    expect(JSON.stringify(service)).not.toContain('United States');
    expect(service?.provider).toEqual({ '@id': expect.stringContaining('#organization') });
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
