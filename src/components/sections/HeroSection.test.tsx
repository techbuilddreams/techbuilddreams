import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { HeroSection } from './HeroSection';
import { GOOGLE_BUSINESS_PROFILE, COMPANY_PHONE } from '../../constants';
import { BOOKING_HREF } from '../../lib/booking';

const html = renderToStaticMarkup(<HeroSection />);

describe('HeroSection', () => {
  it('leads with the owner-language H1, with no city in it', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toContain('Your business, found on Google, booked, and answered.');
    expect(h1).not.toMatch(/Miami|Troy/);
  });

  it('speaks to people whose AI-built app broke', () => {
    expect(html).toMatch(/AI-built app/);
  });

  it('drops the heart pill and the "team of AI agents" line', () => {
    expect(html).not.toMatch(/team of AI agents/i);
    expect(html).not.toContain('lucide-heart');
  });

  it('has both CTAs above the fold: book a call and tap-to-call', () => {
    expect(html).toContain('Book a free 15-min call');
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });

  it('keeps a space around the price separator', () => {
    expect(html.replace(/<!-- -->/g, '')).toContain('Websites from $500 · No hourly billing');
  });

  it('shows real Google proof linked to the Business Profile', () => {
    expect(html).toContain(`href="${GOOGLE_BUSINESS_PROFILE}"`);
    expect(html).toMatch(/5\.0.*Google.*3 reviews/s);
  });

  it('introduces the founder by name, with his real photo (no monogram)', () => {
    expect(html).toContain('Shender Ramos');
    expect(html).toContain('10+ years');
    expect(html).toMatch(/<img[^>]*alt="Shender Ramos, founder of Tech Build Dreams, at his desk"[^>]*>/);
    expect(html).toContain('shender-ramos-founder.jpg');
    expect(html).not.toContain('data-founder-monogram');
  });
});

// Persona test 2026-12-21: a proof line about our own app must not read as a client's.
describe('hero proof says the apps are ours', () => {
  it('Tabla Jaladora and FlexDash are labelled "our app"', () => {
    expect(html).toMatch(/Tabla Jaladora<\/strong>\s*\(our app\)/);
    expect(html).toMatch(/FlexDash<\/strong>\s*\(our app\)/);
  });
});
