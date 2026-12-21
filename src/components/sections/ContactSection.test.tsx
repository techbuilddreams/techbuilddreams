import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContactSection } from './ContactSection';

describe('ContactSection', () => {
  const html = renderToStaticMarkup(<ContactSection />);

  it('is labelled "Send a message", not a booking', () => {
    expect(html).toContain('Send a message');
  });

  it('has an optional phone field', () => {
    expect(html).toMatch(/<input[^>]*type="tel"/);
    expect(html).not.toMatch(/<input[^>]*type="tel"[^>]*required/);
  });

  it('sets expectations and removes pressure', () => {
    expect(html).toContain('We reply within 24 hours. No spam, no pressure.');
  });

  it('no longer shows the old Miami street address', () => {
    expect(html).not.toContain('Biscayne');
  });
});
