import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Footer } from './Footer';

describe('Footer logo', () => {
  // The logo's wordmark is dark navy and there is no reversed lockup; on the
  // gray-900 footer it disappears. Brand rule: put it on a white plate.
  it('sits on a white plate so the dark wordmark stays legible', () => {
    const html = renderToStaticMarkup(<Footer />);
    expect(html).toMatch(/data-logo-plate="true"[^>]*class="[^"]*bg-white/);
  });
});

describe('Footer geography', () => {
  const html = renderToStaticMarkup(<Footer />);

  it('tells one story (Capital Region home, remote US) instead of a city list', () => {
    expect(html).toContain('Capital Region');
    expect(html).not.toContain('West New York');
    expect(html).not.toContain('New Rochelle');
  });
});
