import { describe, it, expect } from 'vitest';
import { pricing, formatUsd } from './pricing';
import { faqs } from './siteData';
import { business } from './business';
import { buildLlmsTxt } from '../lib/aiDiscovery';

describe('formatUsd', () => {
  it('formats whole dollars without cents', () => {
    expect(formatUsd(500)).toBe('$500');
    expect(formatUsd(1500)).toBe('$1,500');
  });
});

describe('price anchors (owner numbers, 2026-12-20)', () => {
  it('websites start at $500 and the care plan is $100/month', () => {
    expect(pricing.websiteFromUsd).toBe(500);
    expect(pricing.carePlanMonthlyUsd).toBe(100);
  });

  it('the cost FAQ answers with the anchors, not an empty "it depends"', () => {
    const cost = faqs.find((f) => /how much/i.test(f.question));
    expect(cost?.answer).toContain('$500');
    expect(cost?.answer).toContain('$100/month');
    expect(cost?.answer).toMatch(/no hourly billing/i);
    expect(cost?.answer).not.toMatch(/^It depends/);
  });

  it('llms.txt / ai.txt state the same anchors (one source of truth)', () => {
    expect(business.pricing).toContain('$500');
    expect(buildLlmsTxt()).toContain('Websites from $500');
  });
});
