import {
  COMPANY_EMAIL,
  COMPANY_PHONE,
  GOOGLE_BUSINESS_PROFILE,
  SOCIAL_LINKS,
} from '../constants';
import { WEBSITE_FROM, CARE_PLAN, QUOTE_LINE } from './pricing';
import { capitalRegionAudit } from './capitalRegionAudit';

/**
 * Canonical business facts — the single source of truth for anything that
 * states who we are, where we are, or what we charge.
 *
 * Consumed by:
 *   - src/lib/schema.ts   (JSON-LD structured data)
 *   - src/lib/aiDiscovery.ts (/llms.txt and /ai.txt)
 *
 * These three used to be maintained by hand and drifted apart. Change a fact
 * here and every consumer stays in sync.
 */

export interface ServiceArea {
  /** Omitted for statewide / nationwide entries. */
  city?: string;
  state: string;
  /** e.g. "NY" — for compact prose (footer, hero). schema.org wants `state`. */
  stateAbbr: string;
  /** Human-readable qualifier, e.g. "remote". */
  note: string;
  /** The regional landing page that covers this city, if any. */
  region?: RegionSlug;
}

/** One landing page per REGION, never per city (Google doorway policy). Slug = URL path. */
export type RegionSlug = 'capital-region' | 'boston-merrimack-valley' | 'bronx-westchester';

export const business = {
  legalName: 'Tech Build Dreams LLC',
  shortName: 'Tech Build Dreams',
  alternateNames: ['Tech Build Dreams', 'TBD'],
  slogan: 'Technology That Builds Dreams',
  foundingDate: '2023',

  email: COMPANY_EMAIL,
  telephone: COMPANY_PHONE,

  /** BCP 47 codes for schema.org `knowsLanguage`. */
  languages: ['en', 'es'],
  /** Display form for the prose-oriented AI discovery files. */
  languageNames: 'English, Spanish',

  description:
    'Software and AI partner for small and medium-sized businesses, working remotely across the United States. We build websites that show up on Google, custom tools that replace spreadsheets, iPhone and Android apps, and 24/7 AI receptionists and automations for booking and follow-ups. A senior engineer builds with AI tools; every change is tested and reviewed before it ships. Bilingual English and Spanish. Remote-first: most work is done by phone and video, and the founder visits in person when a project needs it.',

  /**
   * Remote-first (owner, 2026-12-21): the Google Business Profile is a
   * service-area business with no address, so we publish none — no street,
   * no city, no geo pin. Only the country, so the entity is still placed.
   */
  address: { addressCountry: 'US' },


  /**
   * Matches the GBP's actual hours (confirmed 2026-08-26: the owner keeps
   * the weekend hours as-is). Grouped by distinct opens/closes pair, the
   * same shape schema.org's OpeningHoursSpecification expects, so
   * schema.ts maps this 1:1 instead of reshaping it.
   */
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    { days: ['Saturday'], opens: '09:00', closes: '16:00' },
    { days: ['Sunday'], opens: '12:00', closes: '16:00' },
  ],

  /**
   * Kept in step with the Service area list on the Google Business Profile —
   * that list is the source of truth. Deliberately at city granularity, not
   * the hamlet/neighborhood granularity GBP's picker allows (e.g. Glenmont
   * folds into Albany here).
   *
   * All remote (owner, 2026-12-21): Shender travels to a client when a
   * project needs it, but no area is promised on-site visits.
   */
  serviceAreas: [
    { city: 'Miami', state: 'Florida', stateAbbr: 'FL', note: 'remote' },
    { city: 'Albany', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Schenectady', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Troy', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Colonie', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Latham', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Clifton Park', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Guilderland', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Cohoes', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Rensselaer', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'capital-region' },
    { city: 'Bronx', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'bronx-westchester' },
    { city: 'Yonkers', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'bronx-westchester' },
    { city: 'White Plains', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'bronx-westchester' },
    { city: 'New Rochelle', state: 'New York', stateAbbr: 'NY', note: 'remote', region: 'bronx-westchester' },
    { city: 'Lawrence', state: 'Massachusetts', stateAbbr: 'MA', note: 'remote', region: 'boston-merrimack-valley' },
    { city: 'Methuen', state: 'Massachusetts', stateAbbr: 'MA', note: 'remote', region: 'boston-merrimack-valley' },
    { city: 'Haverhill', state: 'Massachusetts', stateAbbr: 'MA', note: 'remote', region: 'boston-merrimack-valley' },
    { city: 'Lowell', state: 'Massachusetts', stateAbbr: 'MA', note: 'remote', region: 'boston-merrimack-valley' },
    { city: 'Boston', state: 'Massachusetts', stateAbbr: 'MA', note: 'remote', region: 'boston-merrimack-valley' },
    { city: 'West New York', state: 'New Jersey', stateAbbr: 'NJ', note: 'remote' },
  ] as ServiceArea[],

  founder: {
    name: 'Shender Ramos',
    givenName: 'Shender',
    familyName: 'Ramos',
    jobTitle: 'Founder & Lead Software Engineer',
    /** Credentials only — consumers append their own framing sentence. */
    bio: 'a Latino software engineer with 10+ years of experience and two associate degrees, in Computer Science and in Information Technology',
    url: 'https://shenderramos.com',
    alumniOf: 'Northern Essex Community College',
    /** Real photo, cropped from the 2026 desk shot. Used by FounderPhoto and the Person schema. */
    photo: '/images/shender-ramos-founder.jpg',
    /**
     * The founder's OWN profiles — not the company's. Keep these separate from
     * `business.sameAs` so Google resolves the Person and the Organization as
     * two distinct entities.
     *
     * TODO(shender): add a personal LinkedIn and GitHub here. Right now this is
     * the thinnest signal on the site for the person we actually sell.
     */
    sameAs: ['https://shenderramos.com'],
  },

  pricing: `${WEBSITE_FROM}. ${CARE_PLAN} (updates, security, backups, monitoring; app store releases for apps). Apps, AI receptionists and fixes for AI-built apps: ${QUOTE_LINE}`,

  differentiators: [
    'Bilingual English & Spanish service',
    'Latino-owned / Hispanic-owned technology company',
    'Founder is a hands-on senior engineer (not a sales agency) who builds with AI tools and reviews every change',
    'On custom builds, clients own their code, domains and accounts',
    'Remote-first delivery across the United States',
    'Free 15-minute discovery call, response within 24 hours',
  ],

  technologies: [
    { label: 'Frontend', items: 'React, TypeScript, Tailwind CSS' },
    { label: 'Mobile', items: 'Swift (iOS native), Flutter (cross-platform)' },
    { label: 'Backend', items: 'Java Spring Boot, Node.js' },
    { label: 'Database', items: 'PostgreSQL, Firebase' },
    { label: 'Cloud', items: 'AWS (EC2, RDS, S3, Lambda)' },
    { label: 'AI', items: 'AI receptionists and voice agents, automation workflows, OpenAI APIs' },
    { label: 'Mobile monetization', items: 'RevenueCat, AdMob' },
  ],

  /**
   * Public profiles, in the order they appear in the footer.
   *
   * Keep this in step with the Social profiles list on the Google Business
   * Profile — each side previously knew about channels the other did not,
   * which fragments the entity graph Google builds from them.
   */
  socials: [
    { label: 'LinkedIn', url: SOCIAL_LINKS.linkedin },
    { label: 'Instagram', url: SOCIAL_LINKS.instagram },
    { label: 'Facebook', url: SOCIAL_LINKS.facebook },
    { label: 'YouTube', url: SOCIAL_LINKS.youtube },
  ],
} as const;

/**
 * Everything Google and AI crawlers use to resolve us as one entity: the
 * Business Profile plus every social channel. Derived from `socials` so a new
 * profile only has to be added in one place.
 */
export const organizationSameAs: string[] = [
  GOOGLE_BUSINESS_PROFILE,
  ...business.socials.map((s) => s.url),
];

export interface Region {
  slug: RegionSlug;
  /** Display name, as the region page names itself. */
  name: string;
  stateAbbr: string;
  /** One line only we can say about this region: the thing that keeps its page from being a doorway. Owner facts. */
  proof: string;
}

/** Region pages, in the order the hub lists them. Drives /service-areas, the sitemap and llms.txt. */
// Proof lines are in the company voice ("we"); region pages speak as Shender ("I").
export const regions: readonly Region[] = [
  {
    slug: 'capital-region',
    name: 'Capital Region',
    stateAbbr: 'NY',
    proof: `We hand-checked ${capitalRegionAudit.checked} local business websites in ${capitalRegionAudit.month}. Only ${capitalRegionAudit.healthy} were in good shape.`,
  },
  {
    slug: 'boston-merrimack-valley',
    name: 'Boston & Merrimack Valley',
    stateAbbr: 'MA',
    proof: 'Shender grew up in Lawrence and is back in Lawrence and Boston about twice a month.',
  },
  {
    slug: 'bronx-westchester',
    name: 'Bronx & Westchester',
    stateAbbr: 'NY',
    proof:
      'We built and launched the first website for Triple I Roadside Services, a 24/7 towing company in the Bronx. Shender is there at least once a month.',
  },
];

/**
 * Countries outside the US where we have clients and go in person. Deliberately
 * NOT in `serviceAreas` (that list mirrors the US Google Business Profile) and
 * with no landing page of its own (owner, 2026-12-21: hub card only; a new
 * market needs pricing and payment decisions first). Case studies are the proof.
 */
export interface AbroadArea {
  country: string;
  cities: string[];
  proof: string;
  /** Portfolio slugs (each must have a detail page). */
  caseStudies: string[];
}

export const abroadAreas: readonly AbroadArea[] = [
  {
    country: 'Dominican Republic',
    cities: ['Santo Domingo', 'Santiago'],
    proof: 'Three projects in our portfolio are Dominican, and Shender is there in person at least every two to three months.',
    caseStudies: ['drfactory', 'jysmartsolution', 'tiendacloud'],
  },
];

/** A city as it reads mid-sentence: people say "the Bronx". */
export function cityInProse(city: string): string {
  return city === 'Bronx' ? 'the Bronx' : city;
}

/** Service areas with no region page: served remotely, listed on the hub alongside the regions (same list the GBP should carry). */
export function remoteOnlyAreas(): ServiceArea[] {
  return business.serviceAreas.filter((a) => !a.region);
}

/** Cities a regional page covers, in `serviceAreas` order. */
export function regionCities(region: RegionSlug): string[] {
  return business.serviceAreas.filter((a) => a.region === region).map((a) => a.city ?? a.state);
}

/** Every state we serve, in first-appearance order — for schema.org `areaServed`. */
export function serviceAreaStates(): string[] {
  return [...new Set(business.serviceAreas.map((a) => a.state))];
}

/** Cities grouped by state, in first-appearance order — e.g. for footer prose. */
export function serviceAreasByState(): Array<{ state: string; stateAbbr: string; cities: string[] }> {
  const groups: Array<{ state: string; stateAbbr: string; cities: string[] }> = [];
  for (const area of business.serviceAreas) {
    const group = groups.find((g) => g.state === area.state);
    if (group) group.cities.push(area.city ?? area.state);
    else groups.push({ state: area.state, stateAbbr: area.stateAbbr, cities: [area.city ?? area.state] });
  }
  return groups;
}

type HoursGroup = { readonly days: readonly string[]; readonly opens: string; readonly closes: string };

function clock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, '0')}${suffix}` : `${h12}${suffix}`;
}

const abbr = (day: string) => day.slice(0, 3);

/** "Mon–Fri 9am–6pm · Sat 9am–4pm · Sun 12pm–4pm (ET)" — shown next to the phone. */
export function hoursLabel(groups: readonly HoursGroup[] = business.openingHours): string {
  const parts = groups.map((g) => {
    const days = g.days.length > 1 ? `${abbr(g.days[0])}–${abbr(g.days[g.days.length - 1])}` : abbr(g.days[0]);
    return `${days} ${clock(g.opens)}–${clock(g.closes)}`;
  });
  return `${parts.join(' · ')} (ET)`;
}
