import { describe, it, expect } from 'vitest';
import { organizationSchema } from './schema';

/**
 * Remote-first (owner, 2026-12-21): the Google Business Profile is a
 * service-area business with no address. The JSON-LD must say the same, or
 * Google sees two different NAPs for one entity.
 */
describe('organizationSchema (remote-first)', () => {
  const org = organizationSchema as Record<string, unknown>;

  it('publishes no street, city or postal code', () => {
    const address = org.address as Record<string, unknown> | undefined;
    expect(address?.streetAddress).toBeUndefined();
    expect(address?.addressLocality).toBeUndefined();
    expect(address?.postalCode).toBeUndefined();
  });

  it('publishes no geo pin', () => {
    expect(org.geo).toBeUndefined();
  });

  it('still says it serves the whole United States', () => {
    expect(org.areaServed).toContainEqual({ '@type': 'Country', name: 'United States' });
  });
});
