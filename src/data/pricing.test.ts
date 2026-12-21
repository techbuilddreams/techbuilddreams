import { describe, it, expect } from 'vitest';
import { pricing, formatUsd, CARE_PLAN } from './pricing';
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
  it('websites start at $500; the care plan has no published number (owner, 2026-12-21)', () => {
    expect(pricing.websiteFromUsd).toBe(500);
    expect(pricing).not.toHaveProperty('carePlanMonthlyUsd');
    expect(CARE_PLAN).not.toMatch(/\$\d/);
  });

  it('the care plan covers apps too, not only websites', () => {
    expect(CARE_PLAN).toMatch(/websites and apps/i);
    expect(pricing.carePlanAppsAlso).toMatch(/App Store/);
    expect(pricing.carePlanAppsAlso).toMatch(/Google Play/);
  });

  it('the cost FAQ answers with the anchors, not an empty "it depends"', () => {
    const cost = faqs.find((f) => /how much/i.test(f.question));
    expect(cost?.answer).toContain('$500');
    expect(cost?.answer).not.toContain('$100');
    expect(cost?.answer).toMatch(/care plan for websites and apps/i);
    expect(cost?.answer).toMatch(/no hourly billing/i);
    expect(cost?.answer).not.toMatch(/^It depends/);
  });

  it('llms.txt / ai.txt state the same anchors (one source of truth)', () => {
    expect(business.pricing).toContain('$500');
    expect(buildLlmsTxt()).toContain('Websites from $500');
    expect(business.pricing).not.toContain('$100');
    expect(business.pricing).toMatch(/care plan for websites and apps/i);
  });
});
