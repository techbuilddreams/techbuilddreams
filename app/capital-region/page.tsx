import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone, Star, MapPin } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { FounderCard } from '@/components/ui/FounderCard';
import { PricingSection } from '@/components/sections/PricingSection';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { proof } from '@/data/proof';
import { capitalRegionAudit as audit } from '@/data/capitalRegionAudit';
import { regionCities } from '@/data/business';
import { pricing } from '@/data/pricing';
import { breadcrumbSchema, serviceSchema } from '@/lib/schema';
import { shareMetadata } from '@/lib/seo';

const TITLE = 'Capital Region Web Design from $500';
const DESCRIPTION =
  'Web design from $500 for small businesses in Albany, Troy and Schenectady, plus AI receptionists and app fixes. In person when needed. English or Spanish.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/capital-region' },
  ...shareMetadata({ title: TITLE, description: DESCRIPTION, url: '/capital-region' }),
};

const crumbs = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Service areas', url: '/service-areas' },
  { name: 'Capital Region, NY', url: '/capital-region' },
]);

const CITIES = regionCities('capital-region');

const service = serviceSchema({
  id: 'https://techbuilddreams.com/capital-region#web-design',
  name: 'Web design for Capital Region small businesses',
  url: '/capital-region',
  description: DESCRIPTION,
  serviceType: 'Web design',
  category: 'Web design and development',
  audience: 'Small businesses',
  priceMin: pricing.websiteFromUsd,
  areaServed: { state: 'New York', cities: CITIES },
});

const PROBLEMS = [
  {
    title: 'Calls you miss while you’re working',
    body: 'An AI receptionist answers in English or Spanish, takes the details, and books the appointment, so the customer doesn’t call the next shop on the list.',
  },
  {
    title: 'A website nobody finds',
    body: 'A fast site built to show up when someone nearby searches for what you do, with your hours, your services, and a button that calls you.',
  },
  {
    title: 'Hours lost to spreadsheets',
    body: 'Simple tools and automations for the copy-paste work: bookings, follow-ups, invoices, inventory.',
  },
  {
    title: 'An app that got stuck',
    body: 'Built it with AI, or your developer stopped answering? We find what’s actually wrong and finish it.',
  },
];

export default function CapitalRegionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }} />

      <section className="pt-12 pb-16 md:pt-24 md:pb-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <p className="flex items-center text-base text-gray-600 font-medium mb-4">
                <MapPin className="w-4 h-4 mr-1.5" aria-hidden="true" />
                Troy · Albany · Schenectady
              </p>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.05] tracking-tight">
                Your Capital Region business, found on Google, booked, and answered.
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                A local software engineer for small businesses in New York&rsquo;s Capital Region.
                We can meet at your shop, look at the problem with you, and give you a written quote.
                English or Spanish.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <BookCallLink className="bg-blue-700 text-white px-7 py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
                  Book a free 15-min call
                </BookCallLink>
                <a
                  href={`tel:${COMPANY_PHONE}`}
                  className="border border-gray-300 text-gray-900 px-7 py-4 rounded-full font-semibold hover:border-blue-700 hover:text-blue-700 transition-colors flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
                  Call {COMPANY_PHONE_DISPLAY}
                </a>
              </div>
              <a
                href={proof.google.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
              >
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                <strong className="text-gray-900">{proof.google.rating}</strong> on Google (
                {proof.google.reviewCount} reviews)
              </a>
            </div>
            <FounderCard />
          </div>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="audit">
        <Container>
          <h2 id="audit" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            We opened {audit.checked} Capital Region business websites by hand
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-3xl">
            In {audit.month} we checked {audit.checked} local businesses in Albany, Schenectady, Troy, Colonie,
            Clifton Park and nearby: auto shops, HVAC, plumbers, landscapers, restaurants, salons. Only{' '}
            {audit.healthy} were in good shape.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audit.findings.map((f) => (
              <div key={f.label} className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-4xl font-bold text-blue-700 mb-2">{f.count}</p>
                <p className="font-semibold text-gray-900 mb-1">{f.label}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{f.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-600">
            <Link href={`/blog/${audit.postSlug}`} className="text-blue-700 font-semibold hover:text-blue-800">
              Read the full audit and the five-minute check for your own site →
            </Link>
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="problems">
        <Container>
          <h2 id="problems" className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 tracking-tight">
            What local owners call us about
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="rounded-2xl border border-gray-200 bg-white p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-gray-600 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-600">
            Stuck with an app built with AI?{' '}
            <Link href="/ai-app-rescue" className="text-blue-700 font-semibold hover:text-blue-800">
              See how app rescue works →
            </Link>
          </p>
        </Container>
      </section>

      <PricingSection />

      <section className="py-20 bg-white" aria-labelledby="where">
        <Container maxWidth="4xl">
          <h2 id="where" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight">
            Where we meet you
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            By phone, video and screen share — and in person when a project needs it.
          </p>
          <p className="text-gray-600">{CITIES.join(' · ')}</p>
          <p className="mt-4 text-gray-600">
            <Link href="/service-areas" className="text-blue-700 font-semibold hover:text-blue-800">
              See every area we serve →
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
