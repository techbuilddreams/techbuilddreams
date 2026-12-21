/**
 * Price anchors — the owner's numbers (2026-12-20). The single source for every
 * page, FAQ and AI-discovery file that mentions price.
 *
 * Contract clause 3.2 lets a price change when scope changes, so copy says
 * "written quote", never a fixed price.
 */
export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export const pricing = {
  websiteFromUsd: 500,
  carePlanMonthlyUsd: 100,
  carePlanIncludes: 'Updates, security, backups, and small edits.',
} as const;

export const WEBSITE_FROM = `Websites from ${formatUsd(pricing.websiteFromUsd)}`;
export const CARE_PLAN = `Care plan ${formatUsd(pricing.carePlanMonthlyUsd)}/month`;
export const QUOTE_LINE = 'A written quote after a free 15-minute call. No hourly billing.';
