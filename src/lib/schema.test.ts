import { describe, it, expect } from 'vitest';
import { organizationSchema, serviceSchema } from './schema';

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

/** Plan rule: a regional page's Service schema serves THAT region only. */
describe('serviceSchema areaServed', () => {
  const base = {
    id: 'x#service', name: 'n', url: '/x', description: 'd', serviceType: 't', category: 'c',
  };

  it('defaults to the whole United States', () => {
    expect(serviceSchema(base).areaServed).toEqual([{ '@type': 'Country', name: 'United States' }]);
  });

  it('narrows to the given cities, each placed in its state', () => {
    const s = serviceSchema({ ...base, areaServed: { state: 'Massachusetts', cities: ['Lawrence', 'Boston'] } });
    expect(s.areaServed).toEqual([
      { '@type': 'City', name: 'Lawrence', containedInPlace: { '@type': 'State', name: 'Massachusetts' } },
      { '@type': 'City', name: 'Boston', containedInPlace: { '@type': 'State', name: 'Massachusetts' } },
    ]);
  });
});
