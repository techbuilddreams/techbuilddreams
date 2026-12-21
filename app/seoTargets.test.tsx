import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import { renderToStaticMarkup } from 'react-dom/server';

import { metadata as home } from './page';
import { metadata as about } from './about/page';
import { metadata as contact } from './contact/page';
import { metadata as portfolio } from './portfolio/page';
import { metadata as blog } from './blog/page';
import { metadata as services } from './services/page';
import WebPage, { metadata as web } from './services/web-development/page';
import MobilePage, { metadata as mobile } from './services/mobile-apps/page';
import { metadata as voice } from './services/ai-voice-agents/page';
import { metadata as cto } from './services/fractional-cto/page';
import { metadata as rescue } from './ai-app-rescue/page';
import { metadata as capital } from './capital-region/page';
import { metadata as boston } from './boston-merrimack-valley/page';
import { metadata as bronx } from './bronx-westchester/page';
import { metadata as areas } from './service-areas/page';
import EsPage, { metadata as es } from './es/page';
import { generateMetadata as blogPostMetadata } from './blog/[slug]/page';
import { posts } from '@/data/blog';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { HeroSection } from '@/components/sections/HeroSection';

/**
 * Search-result targets from the 2026-12-21 audit (docs/seo-audit-2026-12.md).
 * GSC: "mobile app development company in albany" family sat at position 2 with
 * 0 clicks once "Albany" left the title; "custom software application
 * development services" family sat at 2-7 with 0 clicks.
 */

const BRAND = ' | Tech Build Dreams';

/** The <title> Next will render: the template unless the page opts out with `absolute`. */
function rendered(m: Metadata): string {
  const t = m.title;
  if (t && typeof t === 'object' && 'absolute' in t) return t.absolute;
  return `${String(t)}${BRAND}`;
}

const pages: Record<string, Metadata> = {
  about, contact, portfolio, blog, services, web, mobile, voice, cto, rescue, capital, boston, bronx, areas, es,
};

describe('search titles', () => {
  it.each(Object.entries(pages))('%s: rendered title fits ~65 chars and never repeats the brand', (_, m) => {
    const t = rendered(m);
    expect(t.length).toBeLessThanOrEqual(65);
    expect(t.match(/Tech Build Dreams/g)?.length ?? 0).toBeLessThanOrEqual(1);
  });

  it.each(Object.entries(pages))('%s: description fits 160 chars', (_, m) => {
    expect(String(m.description).length).toBeLessThanOrEqual(160);
  });

  it('mobile apps page names Albany in title and snippet (the query we rank #2 for)', () => {
    expect(rendered(mobile)).toMatch(/Mobile App Develop.*Albany/i);
    expect(String(mobile.description)).toMatch(/Albany/);
  });

  it('web development page matches "custom software / web application development" queries and Albany', () => {
    expect(rendered(web)).toMatch(/Custom Software/i);
    expect(rendered(web)).toMatch(/Albany/);
    expect(String(web.description)).toMatch(/web app/i);
    expect(String(web.description)).toMatch(/Albany/);
  });

  it.each([['mobile', MobilePage], ['web', WebPage]] as const)(
    '%s page body backs the Albany title (Google rewrites titles the page does not support)',
    (_, Page) => {
      const html = renderToStaticMarkup(<Page />);
      expect(html.match(/Albany/g)?.length ?? 0).toBeGreaterThanOrEqual(2);
    },
  );

  it('home keeps its canonical + hreflang pair with /es', () => {
    expect(home.alternates?.languages).toEqual({ en: '/', es: '/es', 'x-default': '/' });
    expect(es.alternates?.languages).toEqual({ en: '/', es: '/es', 'x-default': '/' });
  });

  it.each(posts.map((p) => p.slug))('blog/%s: rendered title fits 60 chars', async (slug) => {
    const m = await blogPostMetadata({ params: Promise.resolve({ slug }) });
    expect(rendered(m).length).toBeLessThanOrEqual(60);
  });
});

describe('on-page signals', () => {
  it('service cards link with the service name, never a bare "Learn more"', () => {
    const html = renderToStaticMarkup(<ServicesSection />);
    expect(html).not.toMatch(/>\s*Learn more\s*</);
    expect(html).toMatch(/href="\/services\/mobile-apps"[^>]*>[^<]*Mobile/);
  });

  it('hero carries the direct-answer subject sentence AI engines quote', () => {
    const html = renderToStaticMarkup(<HeroSection />);
    expect(html).toMatch(/Tech Build Dreams (builds|is)/);
  });

  it('/es content is marked Spanish (root <html> is shared and says en)', () => {
    // React hoists <link rel="preload"> (the hero photo) into <head>; static markup prepends it.
    const body = renderToStaticMarkup(<EsPage />).replace(/^(<link [^>]*\/>)+/, '');
    expect(body).toMatch(/^<[a-z]+ lang="es"/);
  });
});

describe('robots.txt', () => {
  const robots = readFileSync(join(__dirname, '..', 'public', 'robots.txt'), 'utf8');

  it('uses real crawler tokens', () => {
    expect(robots).not.toMatch(/Googlebot-Extended/);
    for (const ua of [
      'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot',
      'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot-Extended', 'Bingbot',
    ]) expect(robots).toMatch(new RegExp(`^User-agent: ${ua}$`, 'm'));
  });

  it('still points at the sitemap', () => {
    expect(robots).toContain('Sitemap: https://techbuilddreams.com/sitemap.xml');
  });
});
