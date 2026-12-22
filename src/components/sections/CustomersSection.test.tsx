import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomersSection } from './CustomersSection';

const html = renderToStaticMarkup(<CustomersSection />);

describe('home portfolio section', () => {
  it('splits client work from our own apps', () => {
    expect(html).toContain('Built for clients');
    expect(html).toContain('Products we built and run');
    expect(html.indexOf('JY Smart Solutions')).toBeLessThan(html.indexOf('Products we built and run'));
    expect(html.indexOf('FlexDash')).toBeGreaterThan(html.indexOf('Products we built and run'));
  });

  it('shows a few, not all ten, and never the personal blog', () => {
    for (const name of ['Nurivion', 'RuntimeClear', 'Elysi', 'Personal Blog']) {
      expect(html).not.toContain(name);
    }
  });

  it('no longer says every project is used by "real customers"', () => {
    expect(html).not.toMatch(/used by real customers/);
  });

  it('links to the full portfolio', () => {
    expect(html).toMatch(/href="\/portfolio"/);
  });
});
