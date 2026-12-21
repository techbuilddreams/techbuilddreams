import { describe, it, expect } from 'vitest';
import { buildLlmsTxt } from './aiDiscovery';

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
