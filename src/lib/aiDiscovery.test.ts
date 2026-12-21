import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildAiTxt } from './aiDiscovery';

// QA finding 5: llms.txt didn't know about the pages this release is about.
describe('llms.txt', () => {
  const txt = buildLlmsTxt();
  it.each(['/ai-app-rescue', '/capital-region', '/es'])('lists %s', (path) => {
    expect(txt).toContain(`https://techbuilddreams.com${path})`);
  });
  it('no longer calls Miami the headquarters', () => {
    expect(txt).not.toMatch(/headquarter|based in Miami/i);
  });
});

describe('remote-first (owner, 2026-12-21)', () => {
  it.each([
    ['llms.txt', buildLlmsTxt],
    ['ai.txt', buildAiTxt],
  ])('%s names no street address or home city', (_name, build) => {
    const out = build();
    expect(out).not.toMatch(/Biscayne|Registered address|Location: |on-site/i);
    expect(out).toMatch(/remote/i);
  });
});
