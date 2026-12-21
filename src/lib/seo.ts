export const SITE_URL = 'https://techbuilddreams.com';

export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const SERVICE_IDS = {
  web: `${SITE_URL}/services/web-development#service`,
  mobile: `${SITE_URL}/services/mobile-apps#service`,
  aiVoice: `${SITE_URL}/services/ai-voice-agents#service`,
  fractionalCto: `${SITE_URL}/services/fractional-cto#service`,
} as const;

export function absUrl(path: string): string {
  if (path.startsWith('http')) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

interface JsonLdProps {
  id?: string;
  data: object;
}

export function jsonLdScript({ id, data }: JsonLdProps) {
  return {
    id,
    type: 'application/ld+json' as const,
    content: JSON.stringify(data),
  };
}

export const SITE_NAME = 'Tech Build Dreams LLC';

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Tech Build Dreams — websites, AI receptionists and app fixes for small businesses',
};

type OpenGraph = NonNullable<import('next').Metadata['openGraph']>;

/**
 * Next.js REPLACES a parent's openGraph/twitter object instead of merging it,
 * so a page that sets its own title would otherwise lose the image, site name
 * and type, and keep the home page's Twitter title. Every page goes through
 * this. Config `images` OVERRIDES a route's own opengraph-image file, so a
 * route with its own card passes { ownImage: true }. twitter:image is left
 * out on purpose so X falls back to og:image.
 */
export function shareMetadata(
  og: OpenGraph & { title: string; description: string },
  opts: { ownImage?: boolean } = {},
) {
  return {
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      ...(opts.ownImage ? {} : { images: [DEFAULT_OG_IMAGE] }),
      ...og,
    } as OpenGraph,
    twitter: {
      card: 'summary_large_image' as const,
      title: og.title,
      description: og.description,
    },
  };
}
