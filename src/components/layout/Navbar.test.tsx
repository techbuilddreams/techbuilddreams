import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { Navbar } from './Navbar';

describe('Navbar (English pages)', () => {
  const html = renderToStaticMarkup(<Navbar />);
  it('keeps the English links and CTA', () => {
    expect(html).toContain('href="/services"');
    expect(html).toContain('href="/es"');
    expect(html).toContain('Let’s Talk');
    expect(html).toMatch(/<a[^>]*aria-label="Tech Build Dreams home"[^>]*href="\/"|<a[^>]*href="\/"[^>]*aria-label="Tech Build Dreams home"/);
  });
});
