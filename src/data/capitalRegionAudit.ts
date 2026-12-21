/**
 * The September 2026 hand-check of 89 Capital Region business websites.
 * Data only we have — it is what keeps /capital-region from being a doorway page.
 * The full write-up is the blog post; capitalRegionAudit.test.ts keeps the two in step.
 */
export const capitalRegionAudit = {
  postSlug: 'capital-region-business-website-audit',
  checked: 89,
  month: 'September 2026',
  findings: [
    { count: 28, label: 'had no website at all', detail: 'A Facebook page or a Yelp listing, nothing they owned.' },
    { count: 9, label: 'had a website that was broken', detail: 'Dead domains, 404s, security warnings before a word loads.' },
    { count: 15, label: 'had a site gone stale', detail: 'Old copyright years, no way to contact anyone, broken on a phone.' },
    { count: 19, label: 'lose every lead after 5pm', detail: 'A decent site with no booking, chat or callback. A form and an empty office.' },
  ],
  healthy: 18,
} as const;
