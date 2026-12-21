import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

/**
 * Site-wide copy rules, enforced on source so a page added later can't
 * reintroduce them. Owner decisions 2026-12-21:
 *  - Remote-first, no home city (owner, 2026-12-21): the GBP is a service-area
 *    business with no address; Shender works remotely and travels to a client
 *    when a project needs it. So no "based in <city>", no street address, no
 *    "on-site" promise for a region. Miami is only the origin story.
 *  - AI is the "how", Shender is the "who": never "a team of AI agents".
 *  - Contract clause 3.2: never a "fixed" price, quote, or retainer.
 *  - Care plan (websites AND apps) has no published number; only "Websites from $500" stays.
 */
const ROOT = join(__dirname, '..');
const SCAN_DIRS = ['app', 'src', 'content'];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(tsx?|mdx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [p] : [];
  });
}

const sources = SCAN_DIRS.flatMap((d) => files(join(ROOT, d))).map((p) => ({
  path: relative(ROOT, p),
  lines: readFileSync(p, 'utf8').split('\n'),
}));

function hits(pattern: RegExp) {
  return sources.flatMap(({ path, lines }) =>
    lines.flatMap((line, i) =>
      // Code comments are exempt; in .mdx a leading `*` is italic copy, not a comment.
      pattern.test(line) && !(path.endsWith('.mdx') ? false : /^\s*(\/\/|\*|\/\*)/.test(line)) ? [`${path}:${i + 1}: ${line.trim().slice(0, 100)}`] : [],
    ),
  );
}

describe('copy rules (all pages)', () => {
  it('scans the real tree', () => {
    expect(sources.length).toBeGreaterThan(40);
  });

  it('never frames Miami as the headquarters', () => {
    expect(hits(/headquarter|miami[- ]based|miami hq/i)).toEqual([]);
  });

  it('never claims a home city or street address (remote-first)', () => {
    expect(hits(/based in (troy|miami|albany)|con base en|biscayne|on-site|geo\.placename/i)).toEqual([]);
  });

  // Albany is allowed back in titles as a MARKET we serve remotely (owner OK 2026-12-21:
  // "recover what gave us views" — GSC had the Albany mobile-app queries at #2 while it was in
  // the title). Miami stays out: 0 clicks ever, position ~70, and it reads as a home city.
  it('never puts Miami in a page title or keyword (remote-first)', () => {
    expect(hits(/(title|tagline)\s*[:=].*\bmiami\b|'[^']*\b(development|CTO|apps?) (in )?miami\b|miami (software|&|and albany)|miami, albany|· miami/i)).toEqual([]);
  });

  it('names Albany only as a market served, never as where we are based', () => {
    expect(hits(/(based|located|headquartered|office) in albany|albany office/i)).toEqual([]);
  });

  it('never says a team of AI agents builds the work', () => {
    expect(hits(/team of AI|AI coding agents/i)).toEqual([]);
  });

  it('never publishes a monthly price (care plan is quoted, owner 2026-12-21)', () => {
    // Scoped to the care plan: blog posts may quote third-party vendor prices per month.
    expect(hits(/carePlanMonthlyUsd|(care plan|mantenimiento)[^.]{0,60}(\$|USD )\s?\d|(\$|USD )\s?\d[\d,]*\s*(\/\s*mo(nth)?\b|al mes)[^.]{0,60}(care|mantenimiento)/i)).toEqual([]);
  });

  it('never promises a fixed price, quote, or retainer', () => {
    expect(hits(/\bfixed\b[^.]{0,40}\b(quote|price|retainer|setup)/i)).toEqual([]);
  });
});
