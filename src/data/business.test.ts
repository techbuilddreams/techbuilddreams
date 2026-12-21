import { describe, it, expect } from 'vitest';
import { business, hoursLabel, regionCities } from './business';

/** Shender answers the (800) himself (owner, 2026-12-21), so the site says when. */
describe('hoursLabel', () => {
  it('formats grouped opening hours compactly, in Eastern time', () => {
    expect(
      hoursLabel([
        { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
        { days: ['Saturday'], opens: '09:00', closes: '16:00' },
        { days: ['Sunday'], opens: '12:00', closes: '16:00' },
      ]),
    ).toBe('Mon–Fri 9am–6pm · Sat 9am–4pm · Sun 12pm–4pm (ET)');
  });

  it('keeps minutes when they are not on the hour', () => {
    expect(hoursLabel([{ days: ['Monday'], opens: '08:30', closes: '17:45' }])).toBe('Mon 8:30am–5:45pm (ET)');
  });

  it('defaults to the business hours', () => {
    expect(hoursLabel()).toMatch(/^Mon–Fri 9am–6pm/);
  });
});

/**
 * Regional pages read their cities from `business.serviceAreas`, so the page,
 * the JSON-LD and the Google Business Profile list can never drift apart.
 * Owner facts 2026-12-21: Lawrence, Haverhill, Methuen, Lowell join Boston.
 */
describe('regionCities', () => {
  it('lists the Capital Region towns, Guilderland included', () => {
    expect(regionCities('capital-region')).toEqual([
      'Albany', 'Schenectady', 'Troy', 'Colonie', 'Latham', 'Clifton Park', 'Guilderland', 'Cohoes', 'Rensselaer',
    ]);
  });

  it('lists Boston & Merrimack Valley, Lawrence first (where the founder grew up)', () => {
    expect(regionCities('boston-merrimack-valley')).toEqual(['Lawrence', 'Methuen', 'Haverhill', 'Lowell', 'Boston']);
  });

  it('lists Bronx & Westchester, Bronx first (where the named client is)', () => {
    expect(regionCities('bronx-westchester')).toEqual(['Bronx', 'Yonkers', 'White Plains', 'New Rochelle']);
  });

  it('keeps every Massachusetts city inside a region (none orphaned in the footer only)', () => {
    const ma = business.serviceAreas.filter((a) => a.state === 'Massachusetts');
    expect(ma.every((a) => a.region === 'boston-merrimack-valley')).toBe(true);
  });
});
