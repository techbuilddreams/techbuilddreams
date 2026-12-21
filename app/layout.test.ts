import { describe, it, expect } from 'vitest';
import { metadata } from './layout';

describe('root metadata', () => {
  const title = (metadata.title as { default: string }).default;

  it('home title fits Google’s ~60-char display and tells the new story (no Miami HQ)', () => {
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title).not.toMatch(/Miami/);
    expect(title).toMatch(/Small Business/);
  });

  it('OG and Twitter titles match the page title', () => {
    expect(metadata.openGraph?.title).toBe(title);
    expect(metadata.twitter?.title).toBe(title);
  });
});
