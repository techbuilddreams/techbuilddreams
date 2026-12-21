import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { capitalRegionAudit as audit } from './capitalRegionAudit';

/** The page and the blog post must quote the same audit, or one of them is lying. */
describe('capitalRegionAudit', () => {
  const post = readFileSync(join(__dirname, '..', '..', 'content', 'blog', `${audit.postSlug}.mdx`), 'utf8');

  it('adds up: every bucket sums to the total checked', () => {
    const sum = audit.findings.reduce((n, f) => n + f.count, 0) + audit.healthy;
    expect(sum).toBe(audit.checked);
  });

  it('says exactly what the blog post says', () => {
    expect(post).toContain(`list of ${audit.checked} small businesses`);
    for (const f of audit.findings) expect(post).toContain(`**${f.count} `);
    expect(post).toContain(`**${audit.healthy} were in good shape`);
    expect(post).toContain(`${audit.checked - audit.healthy} of ${audit.checked}`);
  });
});
