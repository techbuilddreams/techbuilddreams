import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('next/navigation', () => ({ usePathname: () => '/es' }));
const { Navbar } = await import('./Navbar');

// Yanelis (persona test 2026-12-21): on /es the nav said "Let's Talk" and sent her to English pages.
describe('Navbar on /es', () => {
  const html = renderToStaticMarkup(<Navbar />);

  it('speaks Spanish and keeps her on /es', () => {
    expect(html).toContain('Hablemos');
    expect(html).toContain('href="/es#contacto"');
    expect(html).toContain('href="/es#servicios"');
    expect(html).not.toContain('Let’s Talk');
    expect(html).not.toContain('href="/contact"');
    expect(html).not.toContain('href="/services"');
  });

  it('offers English as a labelled way out, marked lang="en"', () => {
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*lang="en"|<a[^>]*lang="en"[^>]*href="\/"/);
  });

  // Rompedor de /es: <html lang="en"> on /es, so the Spanish nav was read as English.
  it('marks the nav itself as Spanish', () => {
    expect(html).toMatch(/<nav[^>]*lang="es"/);
  });

  it('logo goes to the Spanish home', () => {
    expect(html).toMatch(/aria-label="Inicio de Tech Build Dreams"/);
    expect(html).not.toContain('aria-label="Tech Build Dreams home"');
  });
});
