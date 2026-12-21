import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { FounderPhoto } from './FounderPhoto';
import { FounderCard } from './FounderCard';
import { HeroSection } from '../sections/HeroSection';

describe('FounderPhoto — loads fast where it is the first thing you see', () => {
  it('lazy-loads by default (below the fold, e.g. region pages)', () => {
    const html = renderToStaticMarkup(<FounderPhoto />);
    expect(html).toContain('loading="lazy"');
  });

  it('loads eagerly with high priority when preload is set (above the fold)', () => {
    const html = renderToStaticMarkup(<FounderPhoto preload />);
    expect(html).not.toContain('loading="lazy"');
    expect(html).toContain('fetchPriority="high"');
  });

  it('shows a blurred preview while the real photo arrives, so it never pops in from blank', () => {
    const html = renderToStaticMarkup(<FounderPhoto />);
    expect(html).toMatch(/background-image:url\(&quot;data:image\/svg\+xml/);
  });

  it('the home hero preloads the photo', () => {
    const html = renderToStaticMarkup(<HeroSection />);
    expect(html).toContain('fetchPriority="high"');
  });

  it('FounderCard elsewhere stays lazy', () => {
    const html = renderToStaticMarkup(<FounderCard />);
    expect(html).toContain('loading="lazy"');
  });
});

describe('/es hero', () => {
  it('preloads the founder photo too (it sits in the hero)', async () => {
    const { default: EsPage } = await import('../../../app/es/page');
    const html = renderToStaticMarkup(<EsPage />);
    expect(html).toContain('fetchPriority="high"');
  });
});
