import { describe, it, expect } from 'vitest';
import * as siteData from './siteData';
import * as blog from './blog';
import { business } from './business';
import * as aiRescue from './aiRescue';

/**
 * Strings in src/data are rendered by React as TEXT, not HTML, so an entity
 * like `&rsquo;` shows up literally on the page ("Amazon Flex&rsquo;s").
 * Use the real character (’ — “ ” &) instead.
 */
const ENTITY = /&(?:[a-z]+|#\d+|#x[0-9a-f]+);/i;

function collectStrings(value: unknown, path: string, out: Array<[string, string]>) {
  if (typeof value === 'string') out.push([path, value]);
  else if (Array.isArray(value)) value.forEach((v, i) => collectStrings(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) collectStrings(v, `${path}.${k}`, out);
}

describe('data strings are plain text', () => {
  const strings: Array<[string, string]> = [];
  collectStrings(siteData, 'siteData', strings);
  collectStrings(blog, 'blog', strings);
  collectStrings(business, 'business', strings);
  collectStrings(aiRescue, 'aiRescue', strings);

  it('found strings to check', () => {
    expect(strings.length).toBeGreaterThan(50);
  });

  it('contain no HTML entities', () => {
    const offenders = strings.filter(([, s]) => ENTITY.test(s)).map(([p, s]) => `${p}: …${s.match(ENTITY)![0]}…`);
    expect(offenders).toEqual([]);
  });

  // Brand rule: one line-icon set, zero emojis.
  it('contain no emojis', () => {
    const EMOJI = /\p{Extended_Pictographic}/u;
    const offenders = strings.filter(([, s]) => EMOJI.test(s)).map(([p, s]) => `${p}: ${s}`);
    expect(offenders).toEqual([]);
  });

  // Contract clause 3.2 lets the price change with scope: never promise "fixed".
  it('never promise a fixed price', () => {
    const offenders = strings.filter(([, s]) => /\bfixed\b/i.test(s) && /(quote|price)/i.test(s));
    expect(offenders).toEqual([]);
  });
});
