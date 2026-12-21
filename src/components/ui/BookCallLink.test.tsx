import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { BookCallLink } from './BookCallLink';

// Rompedor S1: in tests the env var is unset, so the calendar branch was never rendered.
describe('BookCallLink', () => {
  it('opens an external calendar in a new tab, safely', () => {
    const html = renderToStaticMarkup(<BookCallLink href="https://calendar.app.google/AbC">Book</BookCallLink>);
    expect(html).toContain('href="https://calendar.app.google/AbC"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it('keeps on-site fallbacks in the same tab', () => {
    const html = renderToStaticMarkup(<BookCallLink href="/contact">Book</BookCallLink>);
    expect(html).toContain('href="/contact"');
    expect(html).not.toContain('target=');
  });
});
