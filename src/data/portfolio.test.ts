import { describe, it, expect } from 'vitest';
import { customers, clientWork, ownProducts, homePortfolio, PORTFOLIO_GROUPS } from './siteData';

/**
 * Persona test 2026-12-21 (Denise, burned salon owner): /portfolio said "shipped for clients
 * across the US" while FlexDash, Tabla Jaladora and TiendaCloud are OUR products. A prospect
 * who finds that out stops believing the rest. Every entry now says whose it is.
 */
const CLIENTS = ['jysmartsolution', 'drfactory', 'triple-i-roadside'];
const OWN = ['flexdash', 'tiendacloud', 'tabla-jaladora', 'nurivion', 'runtimeclear', 'elysi'];

describe('portfolio — whose work is it', () => {
  it('every entry is either client work or our own product', () => {
    for (const c of customers) expect(['client', 'own']).toContain(c.relationship);
  });

  it('client work is exactly the projects built for paying clients', () => {
    expect(clientWork().map((c) => c.slug).sort()).toEqual([...CLIENTS].sort());
  });

  it('our own products are exactly the ones we built and run', () => {
    expect(ownProducts().map((c) => c.slug).sort()).toEqual([...OWN].sort());
  });

  it('a personal blog is not portfolio work', () => {
    expect(customers.map((c) => c.slug)).not.toContain('shenderramos');
  });

  it('labels the two groups plainly', () => {
    expect(PORTFOLIO_GROUPS.client.title).toBe('Built for clients');
    expect(PORTFOLIO_GROUPS.own.title).toBe('Products we built and run');
  });
});

describe('portfolio — our products are not written up as if a client hired us', () => {
  const ownText = () =>
    ownProducts()
      .map((c) => [c.description, c.challenge, c.solution, c.outcome].join(' '))
      .join(' ');

  it.each([
    /featured in the App Store/i, // never true, and unverifiable
    /\bA (bilingual )?consumer (mobile )?(app|product) needed\b/i, // client-brief framing
    /\bpaid traffic and press mentions\b/i, // invented
    /\binnovative\b/i,
  ])('no %s', (re) => {
    expect(ownText()).not.toMatch(re);
  });

  it('each own product says it is ours', () => {
    for (const c of ownProducts()) {
      expect(`${c.challenge} ${c.solution}`, c.slug).toMatch(/\bour own\b/i);
    }
  });
});

describe('home portfolio — a few, split, with a door to the rest', () => {
  it('shows the three client projects and three of our apps', () => {
    const { clients, own } = homePortfolio();
    expect(clients.map((c) => c.slug)).toEqual(['jysmartsolution', 'drfactory', 'triple-i-roadside']);
    expect(own.map((c) => c.slug)).toEqual(['flexdash', 'tiendacloud', 'tabla-jaladora']);
  });
});
