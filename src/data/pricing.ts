/**
 * Price anchors — the owner's numbers (2026-12-20). The single source for every
 * page, FAQ and AI-discovery file that mentions price.
 *
 * Contract clause 3.2 lets a price change when scope changes, so copy says
 * "written quote", never a fixed price.
 *
 * Owner 2026-12-21: the care plan has NO published number and covers websites
 * AND apps — an app's upkeep (store releases, OS changes, backend) varies too
 * much for one flat fee. It is priced in the same written quote as the build.
 * Only "Websites from $500" stays as a public anchor.
 */
export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export const pricing = {
  websiteFromUsd: 500,
  carePlanIncludes: 'Updates, security, backups, monitoring, and small edits.',
  carePlanAppsAlso: 'For apps, also App Store and Google Play releases and iOS/Android updates.',
} as const;

export const WEBSITE_FROM = `Websites from ${formatUsd(pricing.websiteFromUsd)}`;
export const CARE_PLAN = 'Monthly care plan for websites and apps, priced in your written quote';
export const QUOTE_LINE = 'A written quote after a free 15-minute call. No hourly billing.';
