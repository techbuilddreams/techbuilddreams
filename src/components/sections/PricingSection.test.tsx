import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { PricingSection } from './PricingSection';

describe('PricingSection', () => {
  const html = renderToStaticMarkup(<PricingSection />);

  it('shows the three anchors', () => {
    expect(html).toContain('$500');
    expect(html).toContain('$100');
    expect(html).toMatch(/written quote/i);
  });

  it('says what the care plan includes and what it does not', () => {
    expect(html).toMatch(/backups/i);
    expect(html).toMatch(/new features are quoted separately/i);
    expect(html).toContain('small edits. New features');
  });

  it('never promises a fixed price and never bills by the hour', () => {
    expect(html).not.toMatch(/fixed price/i);
    expect(html).toMatch(/no hourly billing/i);
  });
});
