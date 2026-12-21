import { describe, it, expect, vi } from 'vitest';

// A hand-typed version equal to today's package.json would pass every other
// test; a version that exists only in this mock cannot be faked.
vi.mock('../../package.json', () => ({ default: { version: '9.8.7' } }));

describe('buildInfo version source', () => {
  it('follows package.json on every bump', async () => {
    const { buildInfo } = await import('./buildInfo');
    expect(buildInfo({}).label).toBe('v9.8.7');
  });
});
