import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import PortfolioPage from './page';

const html = renderToStaticMarkup(PortfolioPage());

/** Text between one group heading and the next (or the end). */
function group(title: string): string {
  const start = html.indexOf(`>${title}</h2>`);
  expect(start, `missing heading "${title}"`).toBeGreaterThan(-1);
  const next = html.indexOf('</h2>', start + title.length + 6);
  return html.slice(start, next === -1 ? undefined : next);
}

describe('/portfolio — client work and our own products are told apart', () => {
  it('no longer claims everything was shipped for clients', () => {
    expect(html).not.toMatch(/shipped for clients across the US/);
  });

  it('client projects sit under "Built for clients"', () => {
    const g = group('Built for clients');
    for (const name of ['JY Smart Solutions', 'DR Factory C+', 'Triple I Roadside Services']) {
      expect(g).toContain(name);
    }
    expect(g).not.toContain('FlexDash');
    expect(g).not.toContain('Tabla Jaladora');
  });

  it('our products sit under "Products we built and run"', () => {
    const g = group('Products we built and run');
    for (const name of ['FlexDash', 'TiendaCloud', 'Tabla Jaladora', 'Nurivion', 'RuntimeClear', 'Elysi']) {
      expect(g).toContain(name);
    }
    expect(g).not.toContain('JY Smart Solutions');
  });

  it('client work comes first', () => {
    expect(html.indexOf('Built for clients')).toBeLessThan(html.indexOf('Products we built and run'));
  });
});
