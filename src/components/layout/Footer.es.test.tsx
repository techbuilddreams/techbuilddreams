import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('next/navigation', () => ({ usePathname: () => '/es' }));
const { Footer } = await import('./Footer');
const { buildInfo } = await import('../../lib/buildInfo');

// Yanelis (persona test 2026-12-21): footer said "Fractional CTO", "Capital Region, NY", all in English.
describe('Footer on /es', () => {
  const html = renderToStaticMarkup(<Footer />);

  it('has no English leftovers', () => {
    for (const s of ['Fractional CTO', 'Capital Region', 'All Services', 'Where we work', 'Company']) {
      expect(html).not.toContain(s);
    }
    expect(html).toContain('Español e inglés');
  });

  it('links the Bronx & Westchester page (it has a Spanish section)', () => {
    expect(html).toContain('href="/bronx-westchester#espanol"');
  });

  it('still shows the build version', () => {
    expect(html).toContain(buildInfo(process.env).label);
  });
});
