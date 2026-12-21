import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { regions, regionCities, remoteOnlyAreas, abroadAreas } from '@/data/business';
import { customers } from '@/data/siteData';
import { breadcrumbSchema, pageItemListSchema } from '@/lib/schema';
import { shareMetadata } from '@/lib/seo';

/**
 * Service-areas hub (docs/plan-seo-local-es-2026-12.md): built once 2+ region
 * pages existed. Every region, city and proof line comes from `regions` and
 * `business.serviceAreas`, so this page, the GBP list and the region pages
 * cannot drift. No per-city pages here or anywhere (Google doorway policy).
 */

const TITLE = 'Service Areas: Albany, Boston, Bronx';
const DESCRIPTION =
  'Websites, AI receptionists and apps for small businesses in the Capital Region, Boston & Merrimack Valley, and the Bronx. Remote across the US.';
const URL = '/service-areas';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  ...shareMetadata({ title: TITLE, description: DESCRIPTION, url: URL }),
};

const crumbs = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Service areas', url: URL },
]);

const list = pageItemListSchema({
  name: 'Tech Build Dreams service areas',
  items: regions.map((r) => ({ name: `${r.name}, ${r.stateAbbr}`, url: `/${r.slug}` })),
});

const REMOTE = new Intl.ListFormat('en', { type: 'conjunction' }).format(
  remoteOnlyAreas().map((a) => (a.city ? `${a.city}, ${a.stateAbbr}` : a.state)),
);

const primaryBtn =
  'bg-blue-700 text-white px-7 py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center';
const secondaryBtn =
  'border border-gray-300 text-gray-900 px-7 py-4 rounded-full font-semibold hover:border-blue-700 hover:text-blue-700 transition-colors flex items-center justify-center';
const h2 = 'text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight';

export default function ServiceAreasPage() {
  return (
    <>
      {[crumbs, list].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <section className="pt-12 pb-12 md:pt-24 md:pb-16 bg-white">
        <Container maxWidth="4xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.05] tracking-tight">
            Where we work: the Capital Region, Boston and the Bronx
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Most projects run by phone, video and screen share, so we work with small businesses anywhere in the
            US, in English or Spanish. These are the regions we know best, each with a real reason we know it.
          </p>
        </Container>
      </section>

      <section className="pb-20 bg-white" aria-labelledby="regions">
        <Container>
          <h2 id="regions" className="sr-only">
            Regions
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {regions.map((r) => (
              <div
                key={r.slug}
                className="group relative rounded-2xl border border-gray-200 bg-white p-8 hover:border-blue-700 transition-colors flex flex-col"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  <Link href={`/${r.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                    {r.name}, {r.stateAbbr}
                  </Link>
                </h3>
                <p data-cities={r.slug} className="flex items-start text-sm text-gray-600 mb-4">
                  <MapPin className="w-4 h-4 mr-1.5 mt-0.5 shrink-0" aria-hidden="true" />
                  {regionCities(r.slug).join(' · ')}
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">{r.proof}</p>
                <span
                  aria-hidden="true"
                  className="mt-auto inline-flex items-center font-semibold text-blue-700 group-hover:text-blue-800"
                >
                  See {r.name}
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </span>
              </div>
            ))}
            {abroadAreas.map((a) => (
              <div
                key={a.country}
                data-abroad={a.country}
                className="rounded-2xl border border-gray-200 bg-white p-8 flex flex-col md:col-span-3"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{a.country}</h3>
                <p className="flex items-start text-sm text-gray-600 mb-4">
                  <MapPin className="w-4 h-4 mr-1.5 mt-0.5 shrink-0" aria-hidden="true" />
                  {a.cities.join(' · ')}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">{a.proof}</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {a.caseStudies.map((slug) => {
                    const c = customers.find((x) => x.slug === slug);
                    return c ? (
                      <li key={slug}>
                        <Link href={`/portfolio/${slug}`} className="font-semibold text-blue-700 hover:text-blue-800">
                          {c.name} →
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="remote">
        <Container maxWidth="4xl">
          <h2 id="remote" className={h2}>
            Somewhere else? Most work is remote anyway.
          </h2>
          <p data-remote-areas="true" className="text-lg text-gray-700 leading-relaxed mb-4">
            We also work with businesses in {REMOTE}, and across the rest of the United States, by phone, video and
            screen share.
          </p>
          <p lang="es" className="text-lg text-gray-700 leading-relaxed mb-10">
            ¿Prefieres en español?{' '}
            <Link href="/es" className="text-blue-700 font-semibold hover:text-blue-800">
              Mira la página en español →
            </Link>
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <BookCallLink className={primaryBtn}>
              <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
              Book a free 15-min call
            </BookCallLink>
            <a href={`tel:${COMPANY_PHONE}`} className={secondaryBtn}>
              <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
              Call {COMPANY_PHONE_DISPLAY}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
