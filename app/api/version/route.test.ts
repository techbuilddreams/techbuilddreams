import { describe, it, expect } from 'vitest';
import { GET } from './route';
import pkg from '../../../package.json';

describe('GET /api/version', () => {
  it('answers "which version is live?" as JSON, uncached', async () => {
    const res = GET();
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    const body = await res.json();
    expect(body.version).toBe(pkg.version);
    expect(body.label).toMatch(new RegExp(`^v${pkg.version.replace(/\./g, '\\.')}`));
    expect(body).toHaveProperty('sha');
  });
});
