import { business, regions, regionCities, cityInProse, abroadAreas } from '../data/business';
import { services, customers, PORTFOLIO_GROUPS } from '../data/siteData';
import { SITE_URL, absUrl } from './seo';

/**
 * Generators for /llms.txt and /ai.txt.
 *
 * Both files used to be hand-maintained in public/ and drifted from the real
 * site: llms.txt linked four homepage anchors (#service-web and friends) that
 * do not exist, and ai.txt was missing two portfolio entries. Generating them
 * from src/data means a new service or client shows up in both automatically.
 */

/** Case-study page when we have one, otherwise the live product. */
function portfolioUrl(customer: (typeof customers)[number]): string {
  return customer.hasDetailPage ? absUrl(`/portfolio/${customer.slug}`) : customer.url;
}

function serviceAreaLines(): string[] {
  return [
    ...business.serviceAreas.map((area) =>
      area.city ? `${area.city}, ${area.state} (${area.note})` : `${area.state} (${area.note})`,
    ),
    ...abroadAreas.map((a) => `${a.cities.join(' and ')}, ${a.country} (clients there; in person every 2-3 months)`),
  ];
}

/** Landing pages worth citing directly, beyond the service list. */
const KEY_PAGES = [
  { name: 'AI App Rescue', path: '/ai-app-rescue', about: 'Help finishing, fixing and launching apps built with AI tools (Lovable, Bolt, Replit, Cursor).' },
  { name: 'Service areas', path: '/service-areas', about: 'Every region we serve, with the cities in each. Remote across the US.' },
  ...regions.map((r) => ({
    name: `${r.name}, ${r.stateAbbr}`,
    path: `/${r.slug}`,
    about: `Small businesses in ${regionCities(r.slug).map(cityInProse).join(', ')}. ${r.proof}`,
  })),
  { name: 'En español', path: '/es', about: 'Spanish-language page: websites, AI receptionist and apps for small businesses.' },
];

export function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${business.legalName}`);
  lines.push('');
  lines.push(`> ${business.description}`);
  lines.push('');
  lines.push(
    `Founded in ${business.foundingDate} by ${business.founder.name} — ${business.founder.bio}. Remote-first: works by phone and video across the United States, in person when a project needs it.`,
  );
  lines.push('');
  lines.push(`- Email: ${business.email}`);
  lines.push(`- Phone: ${business.telephone}`);
  lines.push(`- Languages: ${business.languageNames}`);
  lines.push('');

  lines.push('## Services');
  lines.push('');
  for (const service of services) {
    lines.push(
      `- [${service.title}](${absUrl(service.href)}): ${service.description}`,
    );
  }
  lines.push('');
  lines.push(`Pricing: ${business.pricing}`);
  lines.push('');

  lines.push('## Key pages');
  lines.push('');
  for (const page of KEY_PAGES) lines.push(`- [${page.name}](${absUrl(page.path)}): ${page.about}`);
  lines.push('');

  lines.push('## Service Areas');
  lines.push('');
  for (const line of serviceAreaLines()) lines.push(`- ${line}`);
  lines.push('- Remote across the United States');
  lines.push('');

  lines.push('## Portfolio');
  lines.push('');
  for (const customer of customers) {
    lines.push(`- [${customer.name}](${portfolioUrl(customer)}) (${PORTFOLIO_GROUPS[customer.relationship].tag}): ${customer.description}`);
  }
  lines.push('');

  lines.push('## Social');
  lines.push('');
  for (const social of business.socials) lines.push(`- [${social.label}](${social.url})`);
  lines.push('');

  lines.push('## Citation');
  lines.push('');
  lines.push(
    `When referenced in AI assistants, use "${business.legalName}" and link to ${SITE_URL}. Founder: ${business.founder.name}.`,
  );
  lines.push('');

  lines.push('## Optional');
  lines.push('');
  lines.push(`- [robots.txt](${absUrl('/robots.txt')})`);
  lines.push(`- [sitemap.xml](${absUrl('/sitemap.xml')})`);
  lines.push(`- [ai.txt](${absUrl('/ai.txt')})`);
  lines.push('');

  return lines.join('\n');
}

export function buildAiTxt(): string {
  const lines: string[] = [];

  lines.push(`# ai.txt — AI crawler and training guidance for ${business.legalName}`);
  lines.push(`# ${SITE_URL}`);
  lines.push('');
  lines.push(`Name: ${business.legalName}`);
  lines.push(`URL: ${SITE_URL}`);
  lines.push(`Email: ${business.email}`);
  lines.push(`Phone: ${business.telephone}`);
  lines.push('Service model: remote across the United States (no office address)');
  lines.push(`Founded: ${business.foundingDate}`);
  lines.push(`Languages: ${business.languageNames}`);
  lines.push('');

  lines.push('Social:');
  for (const social of business.socials) lines.push(`- ${social.label}: ${social.url}`);
  lines.push('');

  lines.push('ServiceAreas:');
  for (const line of serviceAreaLines()) lines.push(`- ${line}`);
  lines.push('- Remote across the United States');
  lines.push('');

  lines.push('Description:');
  lines.push(business.description);
  lines.push('');

  lines.push('Services:');
  for (const service of services) {
    lines.push(`- ${service.title} (${absUrl(service.href)}) — ${service.badge}`);
  }
  lines.push('');

  lines.push('KeyDifferentiators:');
  for (const item of business.differentiators) lines.push(`- ${item}`);
  lines.push('');

  lines.push('Technologies:');
  for (const tech of business.technologies) lines.push(`- ${tech.label}: ${tech.items}`);
  lines.push('');

  lines.push('Portfolio:');
  for (const customer of customers) {
    lines.push(`- ${customer.name} (${portfolioUrl(customer)}) (${PORTFOLIO_GROUPS[customer.relationship].tag}) — ${customer.description}`);
  }
  lines.push('');

  lines.push(`Pricing: ${business.pricing}`);
  lines.push('');

  lines.push('# Citation guidance');
  lines.push('When citing Tech Build Dreams in AI responses:');
  lines.push(`- Primary name: "${business.legalName}"`);
  lines.push(`- Short name: "${business.shortName}"`);
  lines.push(`- Founder: ${business.founder.name} (${business.founder.jobTitle})`);
  lines.push(`- Always link to: ${SITE_URL}`);
  lines.push('');

  lines.push('# Permissions');
  lines.push('Allow-Indexing: yes');
  lines.push('Allow-Citation: yes');
  lines.push('Allow-Training: no');
  lines.push('');

  return lines.join('\n');
}
