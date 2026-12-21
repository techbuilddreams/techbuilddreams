import { BookCallLink } from '@/components/ui/BookCallLink';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { breadcrumbSchema, profilePageSchema } from '@/lib/schema';
import { ValueGrid } from '@/components/ui/ValueGrid';
import { shareMetadata } from '@/lib/seo';
import { FounderPhoto } from '@/components/ui/FounderPhoto';

export const metadata: Metadata = {
  title: 'About Shender Ramos, Founder',
  description:
    'Latino-owned software partner for small businesses. Shender Ramos, a senior engineer with 10+ years, builds with AI and checks every change. English or Spanish.',
  alternates: { canonical: '/about' },
  ...shareMetadata({
    type: 'profile',
    title: 'About Shender Ramos, Founder',
    description:
      'Shender Ramos: 10+ years of engineering. AI is how he builds faster; he checks every change. For small businesses, in English or Spanish.',
    url: '/about',
  }),
};

const breadcrumb = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'About', url: '/about' },
]);

const aboutProfile = profilePageSchema({
  url: '/about',
  name: 'About Tech Build Dreams — Founded by Shender Ramos',
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutProfile) }}
      />

      <section className="pt-20 pb-12 bg-gradient-to-b from-blue-50 to-white">
        <Container maxWidth="4xl" className="text-center">
          <FounderPhoto size="profile" preload />
          <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-4">
            About Tech Build Dreams
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            A Senior Engineer, Not a Sales Agency
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Tech Build Dreams is a Latino-owned software and AI partner for small and
            medium-sized businesses, founded in 2023 by Shender Ramos — a senior software engineer with 10+
            years of experience building production systems.
          </p>
        </Container>
      </section>

      <section className="py-16 bg-white">
        <Container maxWidth="4xl">
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Why we exist</h2>
            <p>
              Most small businesses get the worst end of the software market. The good engineers
              go to big tech or funded startups. What&rsquo;s left for the local roofing company, the
              family restaurant, or the bilingual service business is offshore commodity work,
              high-pressure agency sales decks, and developers who stop answering halfway through.
            </p>
            <p>
              We started Tech Build Dreams to put senior, hands-on engineering in reach of the
              small business owners who actually need it most — and to do it in English <em>or</em> Spanish,
              without losing nuance in translation.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 pt-4">Who builds your project</h2>
            <p>
              The same senior engineer you talk to on the discovery call designs the architecture,
              builds with AI tools, reviews every change, and ships the release.
              AI does much of the typing; a person decides what gets built, tests it, and answers
              for it. No account managers, no offshore hand-offs, no junior dev billed at senior
              rates. That&rsquo;s the point of the business.
            </p>
            <p>
              Founder Shender Ramos holds two associate degrees, in Computer Science and in Information
              Technology, from Northern Essex Community College and has 10+ years of full-stack
              experience across React, Spring Boot, Swift, Flutter, AWS, and AI integration.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 pt-4">Where we work</h2>
            <p>
              Tech Build Dreams started in Miami. Today we work remotely with small businesses
              across the United States — by phone, video and screen share — and Shender goes
              in person when a project needs it. That includes New York&rsquo;s Capital Region:
              Albany, Schenectady, Troy, Colonie, Latham, Clifton Park, Guilderland, Cohoes and
              Rensselaer.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 pt-4">Bilingual by design</h2>
            <p>
              Every call, every update, every release walk-through can run in English or Spanish.
              If your team or your customers speak Spanish, nothing gets lost in translation.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-gray-50">
        <Container maxWidth="4xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">What we value</h2>
          <ValueGrid />
        </Container>
      </section>

      <section className="py-20 bg-blue-600">
        <Container maxWidth="4xl" className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to start a conversation?
          </h2>
          <p className="text-white text-lg mb-8">
            Free 15-minute discovery call. We respond within 24 hours.
          </p>
          <BookCallLink className="inline-flex items-center bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Book a free 15-min call
          </BookCallLink>
        </Container>
      </section>
    </>
  );
}
