import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { PricingSection } from './PricingSection';

describe('PricingSection', () => {
  const html = renderToStaticMarkup(<PricingSection />);

  it('shows the $500 anchor and no number for the care plan', () => {
    expect(html).toContain('$500');
    expect(html).not.toContain('$100');
    expect(html).not.toMatch(/\/month/);
    expect(html).toMatch(/written quote/i);
  });

  it('the care plan card covers websites and apps', () => {
    expect(html).toMatch(/Care plan for websites &amp; apps/);
    expect(html).toMatch(/App Store and Google Play releases/);
    expect(html).toMatch(/Priced with your project/);
  });

  it('says what the care plan includes and what it does not', () => {
    expect(html).toMatch(/backups/i);
    expect(html).toMatch(/new features are quoted separately/i);
    expect(html).toMatch(/small edits\.[^<]*New features/);
  });

  it('never promises a fixed price and never bills by the hour', () => {
    expect(html).not.toMatch(/fixed price/i);
    expect(html).toMatch(/no hourly billing/i);
  });
});
