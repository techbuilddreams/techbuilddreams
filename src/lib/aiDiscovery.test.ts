import { describe, it, expect } from 'vitest';
import { buildLlmsTxt, buildAiTxt } from './aiDiscovery';

// QA finding 5: llms.txt didn't know about the pages this release is about.
describe('llms.txt', () => {
  const txt = buildLlmsTxt();
  it.each(['/ai-app-rescue', '/capital-region', '/boston-merrimack-valley', '/bronx-westchester', '/service-areas', '/es'])('lists %s', (path) => {
    expect(txt).toContain(`https://techbuilddreams.com${path})`);
  });
  it('says "the Bronx", the way people say it', () => {
    expect(txt).toContain('the Bronx, Yonkers');
    expect(txt).not.toMatch(/in Bronx\b/);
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

// Persona test 2026-12-21: an assistant reading our files must not say FlexDash is a client.
describe('portfolio in llms.txt / ai.txt says whose work it is', () => {
  it.each([
    ['llms.txt', buildLlmsTxt],
    ['ai.txt', buildAiTxt],
  ])('%s marks client work and our own products', (_name, build) => {
    const out = build();
    expect(out).toMatch(/FlexDash[^\n]*\(our own product\)/);
    expect(out).toMatch(/JY Smart Solutions[^\n]*\(client project\)/);
    expect(out).not.toContain('shenderramos.com');
  });
});
