import type { ComponentType } from 'react';

export interface BlogPost {
  slug: string;
  title: string;
  /** <title> when `title` is over 60 chars; the H1 keeps the full headline. */
  seoTitle?: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  readingTime: string;
  category: string;
  load: () => Promise<{ default: ComponentType }>;
}

/** Shared by the /blog metadata and the RSS channel description. */
export const BLOG_DESCRIPTION =
  'Field notes from a senior engineer building AI receptionists, websites and mobile apps for small businesses. Honest pricing, real tradeoffs.';

export const posts: BlogPost[] = [
  {
    slug: 'capital-region-business-website-audit',
    title: 'I Audited 89 Capital Region Business Websites. Here Is What Is Broken.',
    seoTitle: 'I Audited 89 Albany-Area Business Websites: What Is Broken',
    description:
      'A hand-checked audit of 89 small businesses across Albany, Schenectady, Troy, Colonie and Clifton Park: 28 with no website, 9 actually broken, 15 stale, 19 losing every lead that arrives after 5pm — plus the five-minute check to run on your own site tonight.',
    datePublished: '2026-09-14',
    readingTime: '6 min read',
    category: 'Local Business',
    load: () => import('../../content/blog/capital-region-business-website-audit.mdx'),
  },
  {
    slug: 'ai-visibility-for-small-business',
    title: 'AI Visibility for Small Business: How to Get Recommended by ChatGPT, Gemini, and Google AI Overviews',
    seoTitle: 'AI Visibility for Small Business: Get Recommended by ChatGPT',
    description:
      'What AI visibility (AEO/GEO) actually means in 2026, how ChatGPT, Claude, Gemini, Perplexity, and Google AI Overviews decide who to recommend, and the seven-item checklist to fix your site this week — without paying a vendor.',
    datePublished: '2026-05-30',
    readingTime: '7 min read',
    category: 'AI Search & SEO',
    load: () => import('../../content/blog/ai-visibility-for-small-business.mdx'),
  },
  {
    slug: 'how-much-does-an-ai-voice-agent-cost',
    title: 'How Much Does an AI Voice Agent Cost for a Small Business?',
    description:
      'A real breakdown of setup and monthly costs for AI voice agents — including providers, voice quality tiers, integration time, and what to budget for a service business in 2026.',
    datePublished: '2026-05-10',
    readingTime: '6 min read',
    category: 'AI Voice Agents',
    load: () => import('../../content/blog/how-much-does-an-ai-voice-agent-cost.mdx'),
  },
  {
    slug: 'react-or-flutter-which-to-build-first',
    title: 'React or Flutter: Which Should You Build First?',
    description:
      'A senior engineer’s decision framework for picking between React web and Flutter mobile when you only have budget to build one — based on user behavior, distribution, and economics.',
    datePublished: '2026-04-22',
    readingTime: '7 min read',
    category: 'Engineering',
    load: () => import('../../content/blog/react-or-flutter-which-to-build-first.mdx'),
  },
  {
    slug: 'what-is-a-fractional-cto',
    title: 'What Is a Fractional CTO and When Do You Actually Need One?',
    description:
      'When to hire a fractional CTO, what the engagement looks like in practice, what it costs, and the warning signs that you needed one six months ago.',
    datePublished: '2026-03-18',
    readingTime: '5 min read',
    category: 'Leadership',
    load: () => import('../../content/blog/what-is-a-fractional-cto.mdx'),
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}

/** When the blog last changed — the newest edit, not the newest publish. */
export function latestPostDate(): Date | null {
  return posts.reduce<Date | null>((latest, post) => {
    const stamp = new Date(post.dateModified ?? post.datePublished);
    return !latest || stamp > latest ? stamp : latest;
  }, null);
}

/** Newest first. */
export function postsByDateDesc(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime(),
  );
}
