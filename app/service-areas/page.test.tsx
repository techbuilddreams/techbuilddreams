import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import ServiceAreasPage, { metadata } from './page';
import CapitalPage from '../capital-region/page';
import BostonPage from '../boston-merrimack-valley/page';
import BronxPage from '../bronx-westchester/page';
import { BOOKING_HREF } from '@/lib/booking';
import { COMPANY_PHONE } from '@/constants';
import { business, regions, regionCities, remoteOnlyAreas, abroadAreas } from '@/data/business';
import { customers } from '@/data/siteData';
import { buildLlmsTxt } from '@/lib/aiDiscovery';
import { organizationSchema } from '@/lib/schema';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<ServiceAreasPage />);
const text = html.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&rsquo;/g, "'");

function jsonLd(type: string): Record<string, unknown> | undefined {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map((m) => JSON.parse(m[1]))
    .find((j) => j['@type'] === type);
}

/**
 * The hub (docs/plan-seo-local-es-2026-12.md): one page linking every region page,
 * built only once 2+ regions exist. It reads the region list, so a 4th region
 * shows up here, in the sitemap and in llms.txt without touching this page.
 */
describe('/service-areas', () => {
  it('fits title/description limits and is canonical + in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe('/service-areas');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/service-areas');
  });

  it('links every region page, and every region page exists', () => {
    expect(regions.length).toBeGreaterThanOrEqual(3);
    for (const r of regions) {
      expect(html).toContain(`href="/${r.slug}"`);
      expect(existsSync(join(__dirname, '..', r.slug, 'page.tsx'))).toBe(true);
    }
  });

  it('lists each region\'s own cities on its card, and the remote-only areas in their line', () => {
    for (const r of regions) {
      const cities = html.match(new RegExp(`data-cities="${r.slug}"[^>]*>(.*?)</p>`, 's'))?.[1] ?? '';
      for (const c of regionCities(r.slug)) expect(cities).toContain(c);
    }
    const remote = html.match(/data-remote-areas="true"[^>]*>(.*?)<\/p>/s)?.[1] ?? '';
    for (const a of remoteOnlyAreas()) expect(remote).toContain(a.city ?? a.state);
    expect(remoteOnlyAreas().length).toBeGreaterThan(0);
  });

  it('gives each region its own proof line, still different once the place names are removed', () => {
    const places = business.serviceAreas.map((a) => a.city ?? a.state).concat(regions.map((r) => r.name));
    const strip = (p: string) => places.reduce((acc, w) => acc.split(w).join(''), p).replace(/\W+/g, ' ').trim();
    const stripped = regions.map((r) => strip(r.proof));
    expect(new Set(stripped).size).toBe(regions.length);
    for (const r of regions) expect(text).toContain(r.proof);
  });

  it('promises in-person meetings only for the regions, not for remote-only areas', () => {
    const remote = html.match(/data-remote-areas="true"[^>]*>(.*?)<\/p>/s)?.[1] ?? '';
    expect(remote).not.toMatch(/in person/i);
  });

  it('marks the Spanish line as Spanish (WCAG 3.1.2)', () => {
    expect(html).toMatch(/<p[^>]*lang="es"[^>]*>[^<]*¿Prefieres en español\?/);
  });

  it('declares an ItemList of the region pages in order', () => {
    const list = jsonLd('ItemList');
    const urls = (list?.itemListElement as Array<{ url: string }>).map((i) => i.url);
    expect(urls).toEqual(regions.map((r) => `https://techbuilddreams.com/${r.slug}`));
  });

  it('makes no claim we cannot back: no home base', () => {
    expect(text).not.toMatch(/based in|located in|office in|headquarter|on-site/i);
  });

  it('shows every way to reach us', () => {
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
    expect(html).toContain('href="/es"');
  });
});

/**
 * Owner facts 2026-12-21: three portfolio clients are Dominican (DR Factory C+,
 * JY Smart Solutions, TiendaCloud) and Shender is there at least every 2-3 months.
 * Owner chose: a hub card only, no own DR page (a new market needs pricing and
 * payment decisions first). Not in serviceAreas: that list mirrors the US GBP.
 */
describe('/service-areas: Dominican Republic card', () => {
  const dr = abroadAreas.find((a) => a.country === 'Dominican Republic');
  // The card runs from its marker to the end of the regions grid section.
  const card = html.match(/data-abroad="Dominican Republic"(.*?)<\/section>/s)?.[1] ?? '';

  it('exists, with Santo Domingo and Santiago', () => {
    expect(dr).toBeDefined();
    expect(card).toContain('Santo Domingo');
    expect(card).toContain('Santiago');
  });

  it('links each Dominican case study, and each one has a real page', () => {
    for (const slug of dr!.caseStudies) {
      const c = customers.find((x) => x.slug === slug);
      expect(c?.hasDetailPage).toBe(true);
      expect(card).toContain(`href="/portfolio/${slug}"`);
      expect(card).toContain(c!.name.replace(/&/g, '&amp;'));
    }
    expect(dr!.caseStudies).toEqual(['drfactory', 'jysmartsolution', 'tiendacloud']);
  });

  it('states the real visit cadence and nothing bigger', () => {
    expect(card).toMatch(/at least every two to three months/i);
    expect(card).not.toMatch(/once a month|twice a month|based in|located in/i);
  });

  it('is in the org schema and llms.txt, but not in the GBP-mirrored serviceAreas', () => {
    expect(JSON.stringify(organizationSchema.areaServed)).toContain('"Country","name":"Dominican Republic"');
    expect(buildLlmsTxt()).toMatch(/Dominican Republic/);
    expect(business.serviceAreas.some((a) => /Dominican/.test(a.state))).toBe(false);
  });
});

describe('region pages link back to the hub', () => {
  it.each([
    ['capital-region', CapitalPage],
    ['boston-merrimack-valley', BostonPage],
    ['bronx-westchester', BronxPage],
  ])('/%s links /service-areas and nests under it in the breadcrumb', (_slug, Page) => {
    const page = renderToStaticMarkup(<Page />);
    expect(page).toContain('href="/service-areas"');
    const crumbs = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map((m) => JSON.parse(m[1]))
      .find((j) => j['@type'] === 'BreadcrumbList');
    const urls = (crumbs?.itemListElement as Array<{ item: string }>).map((i) => i.item);
    expect(urls).toEqual([
      'https://techbuilddreams.com/',
      'https://techbuilddreams.com/service-areas',
      `https://techbuilddreams.com/${_slug}`,
    ]);
  });
});

describe('regions data', () => {
  it('has one entry per region slug used by a service area, and no empty region', () => {
    const used = [...new Set(business.serviceAreas.flatMap((a) => (a.region ? [a.region] : [])))];
    expect(regions.map((r) => r.slug).sort()).toEqual(used.sort());
    for (const r of regions) expect(regionCities(r.slug).length).toBeGreaterThan(0);
  });
});
