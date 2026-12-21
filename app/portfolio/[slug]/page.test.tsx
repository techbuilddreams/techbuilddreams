import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import CaseStudyPage from './page';
import { getCaseStudyBySlug } from '@/data/siteData';

async function render(slug: string): Promise<string> {
  return renderToStaticMarkup(await CaseStudyPage({ params: Promise.resolve({ slug }) }));
}

/**
 * Owner 2026-12-21: we built Triple I's first website and launched it; the
 * client now runs it themselves (today it is WordPress). The page must not
 * present today's live site as our work.
 */
describe('/portfolio/[slug] — handed-off sites', () => {
  it('Triple I is marked handed off, with the stack we actually shipped', () => {
    const t = getCaseStudyBySlug('triple-i-roadside');
    expect(t?.handedOff).toBe(true);
    expect(t?.stack).not.toContain('WordPress');
  });

  it('says the client runs it now, and labels the link as their current site', async () => {
    const html = await render('triple-i-roadside');
    expect(html).toMatch(/now runs this site themselves/);
    expect(html).toMatch(/Visit their current site/);
    expect(html).not.toMatch(/Visit Triple I/);
  });

  it('leaves sites we still run unchanged', async () => {
    const html = await render('nurivion');
    expect(html).toMatch(/Visit Nurivion/);
    expect(html).not.toMatch(/now runs this site themselves/);
  });
});
