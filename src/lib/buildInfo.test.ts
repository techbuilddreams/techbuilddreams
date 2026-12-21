import { describe, it, expect } from 'vitest';
import { buildInfo, buildLabel } from './buildInfo';
import pkg from '../../package.json';

describe('buildLabel', () => {
  it('shows the semver and the short commit SHA', () => {
    expect(buildLabel({ version: '2.5.0', sha: '419491d7e2a1b3c4d5e6f708192a3b4c5d6e7f80' })).toBe(
      'v2.5.0 · 419491d',
    );
  });

  it('shows only the version when no SHA is known (local dev)', () => {
    expect(buildLabel({ version: '2.5.0', sha: null })).toBe('v2.5.0');
  });
});

describe('buildInfo', () => {
  it('reads the version from package.json, never a hand-typed copy', () => {
    expect(buildInfo({}).version).toBe(pkg.version);
  });

  it('takes the commit from Vercel at build time', () => {
    const info = buildInfo({ VERCEL_GIT_COMMIT_SHA: 'ABCDEF1234567890abcdef1234567890abcdef12' });
    expect(info.sha).toBe('abcdef1234567890abcdef1234567890abcdef12');
    expect(info.label).toBe(`v${pkg.version} · abcdef1`);
  });

  it.each(['', '   ', 'not-a-sha', '<script>', 'abc'])(
    'ignores a missing or malformed SHA (%j) instead of printing it',
    (raw) => {
      const info = buildInfo({ VERCEL_GIT_COMMIT_SHA: raw });
      expect(info.sha).toBeNull();
      expect(info.label).toBe(`v${pkg.version}`);
    },
  );
});
