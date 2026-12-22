import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Footer } from './Footer';
import { FooterView } from './FooterView';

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

  it('links the service-areas hub so every region page is two clicks from anywhere', () => {
    expect(html).toContain('href="/service-areas"');
  });
});

describe('Footer build identity', () => {
  // Release rule: a visitor (or we) must be able to read which version is live.
  it('shows the running version as vX.Y.Z', async () => {
    const { buildInfo } = await import('../../lib/buildInfo');
    const html = renderToStaticMarkup(<Footer />);
    expect(html).toMatch(/data-build-version="true"[^>]*>v\d+\.\d+\.\d+/);
    expect(html).toContain(buildInfo(process.env).label);
  });
});

// Rompedor de /es: the client view computed the year itself, so a page built in 2026 and opened
// in 2027 would hydrate to a different string (React #418) on every page.
describe('Footer year', () => {
  it('comes from the server shell, never from the client clock', () => {
    const html = renderToStaticMarkup(<FooterView buildLabel="v0.0.0" year={1999} />);
    expect(html).toContain('© 1999');
  });
});

describe('Footer server shell', () => {
  it('passes the current year to the view', () => {
    expect(renderToStaticMarkup(<Footer />)).toContain(`© ${new Date().getFullYear()}`);
  });
});
