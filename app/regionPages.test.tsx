import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import CapitalPage from './capital-region/page';
import BostonPage from './boston-merrimack-valley/page';
import BronxPage from './bronx-westchester/page';

/**
 * Doorway guard (Rompedor de SEO local, 2026-12-21): Boston and Bronx shared
 * ~1/3 of their visible text (5-word shingles, Jaccard 0.33) — the same body
 * with a swapped place name, listed side by side on /service-areas. Google's
 * doorway policy targets exactly that. Each region page must stand on its own.
 */
const MAX_OVERLAP = 0.15;

function visibleText(html: string): string {
  return html
    .replace(/<script[^>]*>.*?<\/script>/gs, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .toLowerCase();
}

function shingles(text: string, n = 5): Set<string> {
  const words = text.split(/[^\p{L}\p{N}$]+/u).filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + n <= words.length; i++) out.add(words.slice(i, i + n).join(' '));
  return out;
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  let inter = 0;
  for (const s of a) if (b.has(s)) inter++;
  return inter / (a.size + b.size - inter);
}

const pages = {
  'capital-region': shingles(visibleText(renderToStaticMarkup(<CapitalPage />))),
  'boston-merrimack-valley': shingles(visibleText(renderToStaticMarkup(<BostonPage />))),
  'bronx-westchester': shingles(visibleText(renderToStaticMarkup(<BronxPage />))),
};

const names = Object.keys(pages) as Array<keyof typeof pages>;
const pairs = names.flatMap((a, i) => names.slice(i + 1).map((b) => [a, b] as const));

describe('region pages are not near-duplicates', () => {
  it('measures something real (each page has substantial text)', () => {
    for (const n of names) expect(pages[n].size).toBeGreaterThan(300);
    expect(jaccard(pages['capital-region'], pages['capital-region'])).toBe(1);
  });

  it.each(pairs)(`%s vs %s share at most ${MAX_OVERLAP * 100}% of their 5-word sequences`, (a, b) => {
    expect(jaccard(pages[a], pages[b])).toBeLessThanOrEqual(MAX_OVERLAP);
  });
});

// Rompedor de /es: /es links to /bronx-westchester#espanol; the sticky nav covered that heading.
import BronxScrollPage from './bronx-westchester/page';
import { renderToStaticMarkup as renderBronx } from 'react-dom/server';
describe('/bronx-westchester#espanol', () => {
  it('lands below the sticky nav', () => {
    const h = renderBronx(<BronxScrollPage />);
    expect(h).toMatch(/<h2 id="espanol" class="[^"]*scroll-mt-24/);
  });
});
