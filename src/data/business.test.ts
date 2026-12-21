import { describe, it, expect } from 'vitest';
import { hoursLabel } from './business';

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
