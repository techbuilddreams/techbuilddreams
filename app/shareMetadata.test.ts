import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';

/**
 * Next.js REPLACES a parent's openGraph/twitter object instead of merging it
 * (Rompedor finding 3). Any page that sets its own openGraph must therefore
 * carry the share basics itself, or WhatsApp/Facebook previews lose the image.
 */
const PAGES: Record<string, () => Promise<{ metadata: Metadata }>> = {
  '/': () => import('./page'),
  '/about': () => import('./about/page'),
  '/ai-app-rescue': () => import('./ai-app-rescue/page'),
  '/blog': () => import('./blog/page'),
  '/capital-region': () => import('./capital-region/page'),
  '/contact': () => import('./contact/page'),
  '/es': () => import('./es/page'),
  '/portfolio': () => import('./portfolio/page'),
  '/services': () => import('./services/page'),
  '/services/ai-voice-agents': () => import('./services/ai-voice-agents/page'),
  '/services/fractional-cto': () => import('./services/fractional-cto/page'),
  '/services/mobile-apps': () => import('./services/mobile-apps/page'),
  '/services/web-development': () => import('./services/web-development/page'),
};

const hasImageRoute = (path: string) =>
  existsSync(join(__dirname, path === '/' ? '' : path, 'opengraph-image.tsx'));

describe.each(Object.keys(PAGES))('share metadata on %s', (path) => {
  it('keeps site name, type and an image (config or opengraph-image route)', async () => {
    const { metadata } = await PAGES[path]();
    const og = metadata.openGraph as Record<string, unknown> | undefined;
    if (!og) return; // inherits the root's complete object
    expect(og.siteName).toBe('Tech Build Dreams LLC');
    expect(og.type).toBeTruthy();
    // Config images OVERRIDE a route's own opengraph-image card (verified in
    // the build output), so pages with a card must not set the default.
    if (hasImageRoute(path)) expect(og.images).toBeUndefined();
    else expect(og.images).toBeTruthy();
  });

  it('sends Twitter/X the same title as Open Graph, not the home page title', async () => {
    const { metadata } = await PAGES[path]();
    const og = metadata.openGraph as Record<string, unknown> | undefined;
    if (!og) return;
    const tw = metadata.twitter as Record<string, unknown> | undefined;
    expect(tw?.title).toBe(og.title);
    expect(tw?.card).toBe('summary_large_image');
  });
});
