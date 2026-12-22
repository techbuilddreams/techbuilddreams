import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { clientWork, ownProducts, PORTFOLIO_GROUPS } from '@/data/siteData';
import { breadcrumbSchema } from '@/lib/schema';
import { shareMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Portfolio: Websites, Apps & AI Case Studies',
  description:
    'Real projects by Tech Build Dreams: AI-powered SaaS, mobile apps on the App Store and Google Play, bilingual business websites. Live links, real screenshots.',
  alternates: { canonical: '/portfolio' },
  ...shareMetadata({
    title: 'Portfolio: Websites, Apps & AI Case Studies',
    description:
      'Selected case studies: AI SaaS, mobile apps, and business sites built by Tech Build Dreams.',
    url: '/portfolio',
  }),
};

const breadcrumb = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Portfolio', url: '/portfolio' },
]);

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <section className="pt-20 pb-12 bg-gradient-to-b from-blue-50 to-white">
        <Container maxWidth="4xl" className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Selected Work
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Two kinds of work, labelled so you know which is which: projects businesses hired us to
            build, and products we built and still run ourselves. Every one is live — open it and
            check.
          </p>
        </Container>
      </section>

      {[
        { ...PORTFOLIO_GROUPS.client, items: clientWork() },
        { ...PORTFOLIO_GROUPS.own, items: ownProducts() },
      ].map((group) => (
        <section key={group.title} className="py-12 bg-white">
          <Container>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{group.title}</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {group.items.map((customer) => (
                <PortfolioCard key={customer.slug} customer={customer} />
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="py-20 bg-blue-600">
        <Container maxWidth="4xl" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Want to see your project here?
          </h2>
          <p className="text-white text-lg mb-8">
            Tell us what you&rsquo;re building. We respond within 24 hours.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Start a Project
          </Link>
        </Container>
      </section>
    </>
  );
}
