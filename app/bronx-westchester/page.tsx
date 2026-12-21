import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone, Star, MapPin, MessageCircle } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { FounderCard } from '@/components/ui/FounderCard';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { proof, playStoreSummary } from '@/data/proof';
import { regionCities } from '@/data/business';
import { pricing } from '@/data/pricing';
import { BOOKING_HREF } from '@/lib/booking';
import { localizedBookingHref, whatsappHref } from '@/lib/contact';
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema';
import { shareMetadata } from '@/lib/seo';

/**
 * Regional page #3 (docs/plan-seo-local-es-2026-12.md). Copy: Fable copywriter,
 * 2026-12-21, from owner facts only: Triple I Roadside Services (Bronx) is a
 * nameable client; we built and launched its first website, and the client now
 * runs it themselves (so we link our case study, never their live site).
 * Visit frequency is unknown, so no in-person cadence is claimed.
 * One bilingual page (Spanish section marked lang="es"), so no hreflang.
 */

const TITLE = 'Bronx & Westchester Websites & AI';
const DESCRIPTION =
  'Websites from $500, AI receptionists and app fixes for small businesses in the Bronx, Yonkers and White Plains. English or Spanish.';
const URL = '/bronx-westchester';
const CASE_STUDY = '/portfolio/triple-i-roadside';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  ...shareMetadata({ title: TITLE, description: DESCRIPTION, url: URL }),
};

const CITIES = regionCities('bronx-westchester');
const usd = `$${pricing.websiteFromUsd}`;

const crumbs = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Service areas', url: '/service-areas' },
  { name: 'Bronx & Westchester, NY', url: URL },
]);

const service = serviceSchema({
  id: `https://techbuilddreams.com${URL}#service`,
  name: 'Websites, AI receptionists and apps for Bronx and Westchester small businesses',
  url: URL,
  description: DESCRIPTION,
  serviceType: 'Web design and AI receptionist',
  category: 'Software for small businesses',
  audience: 'Small businesses',
  priceMin: pricing.websiteFromUsd,
  areaServed: { state: 'New York', cities: CITIES },
});

const PROBLEMS = [
  {
    title: 'The phone rings while you are under a car',
    body: 'An AI receptionist picks up in English or Spanish, takes the details and books the appointment. The caller gets an answer instead of a voicemail.',
  },
  {
    title: 'Someone searches from the sidewalk, and another shop gets the call',
    body: `A fast, mobile-first website with your hours, your services, the areas you cover and a button that calls you, built so Google can find it when someone in the Bronx or Yonkers looks for what you do. Websites from ${usd}, with a written quote before any work starts.`,
  },
  {
    title: 'Jobs live in a notebook, a spreadsheet and WhatsApp',
    body: 'Automations that keep bookings, orders and follow-ups in one place, so nobody types the same thing three times.',
  },
  {
    title: 'An app that stalled halfway',
    body: 'Started it with Lovable, Bolt or Cursor, or the previous developer stopped answering? I find what is actually broken and finish it. New iPhone and Android apps too, when the business really needs one.',
  },
];

const FAQS_ES = [
  {
    question: '¿Vienes en persona?',
    answer:
      'Casi todo se resuelve por teléfono, video y pantalla compartida, y en persona cuando un proyecto lo necesita. ¿Qué tendríamos que ver juntos en tu negocio para que valga la visita?',
  },
  {
    question: '¿Cuánto cuesta?',
    answer: `Las páginas web empiezan desde USD ${pricing.websiteFromUsd}. Para lo demás recibes una cotización por escrito después de una llamada gratis de 15 minutos. Ves el precio antes de que empiece cualquier trabajo.`,
  },
  {
    question: '¿Has trabajado con algún negocio del Bronx?',
    answer:
      'Sí. Diseñé, construí y lancé la primera página web de Triple I Roadside Services, una compañía de grúas y asistencia en carretera 24/7 en el Bronx. Hoy la manejan ellos mismos, así que puede verse distinta a como la entregué.',
  },
];

const faqSchema = faqPageSchema(FAQS_ES);

const primaryBtn =
  'bg-blue-700 text-white px-7 py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center';
const secondaryBtn =
  'border border-gray-300 text-gray-900 px-7 py-4 rounded-full font-semibold hover:border-blue-700 hover:text-blue-700 transition-colors flex items-center justify-center';
const whatsappBtn =
  'bg-[#1f7a4d] text-white px-7 py-4 rounded-full font-semibold hover:bg-[#17613d] transition-colors flex items-center justify-center';
const h2 = 'text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight';

export default function BronxWestchesterPage() {
  return (
    <>
      {[crumbs, service, faqSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <section className="pt-12 pb-16 md:pt-24 md:pb-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <p className="flex items-center text-base text-gray-600 font-medium mb-4">
                <MapPin className="w-4 h-4 mr-1.5" aria-hidden="true" />
                {CITIES.join(' · ')}
              </p>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.05] tracking-tight">
                From the Bronx to White Plains, a website that gets the call and a phone that gets answered.
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                I&rsquo;m Shender Ramos, a software engineer with more than 10 years of experience. I build websites,
                AI receptionists and apps for small businesses in the Bronx, Yonkers, White Plains and New Rochelle,
                in English or Spanish.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <BookCallLink className={primaryBtn}>
                  <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
                  Book a free 15-min call
                </BookCallLink>
                <a href={`tel:${COMPANY_PHONE}`} className={secondaryBtn}>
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

      <section className="py-20 bg-gray-50" aria-labelledby="proof">
        <Container maxWidth="4xl">
          <h2 id="proof" className={h2}>
            I built and launched the first website for a 24/7 towing company in the Bronx.
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              Triple I Roadside Services tows, jump-starts, opens locked cars and changes tires in the Bronx, around
              the clock. I designed and built their first website and launched it to production.
            </p>
            <p>
              Nobody reads a long page at 2am next to a car that won&rsquo;t start. So the site was built for the
              phone first: one tap calls dispatch, and the service and coverage pages answer the two questions a
              stranded driver has. Do you do this, and do you come here?{' '}
              <Link href={CASE_STUDY} className="text-blue-700 font-semibold hover:text-blue-800">
                Read the Triple I case study →
              </Link>
            </p>
            <p>
              Most businesses here work the same way, whether it is an auto repair shop, a deli, a salon or a
              contractor. The customer has a phone in hand and wants an answer now. My own apps are live on the App
              Store and Google Play.{' '}
              <a
                href={proof.tablaJaladora.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:text-blue-800"
              >
                {proof.tablaJaladora.name}: {playStoreSummary(proof.tablaJaladora, 'en')}
              </a>
              . AI is how I work faster. The person who checks the work and answers you is me.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="problems">
        <Container>
          <h2 id="problems" className={`${h2} mb-12`}>
            Four problems worth a 15-minute call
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

      <section lang="es" className="py-20 bg-gray-50" aria-labelledby="espanol">
        <Container maxWidth="4xl">
          <h2 id="espanol" className={h2}>
            ¿Tienes un negocio en el Bronx, Yonkers o New Rochelle? Hablemos en español.
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-10">
            <p>
              Parece que tu negocio vive del teléfono: si nadie contesta, el cliente llama al siguiente. Y cuando
              buscas ayuda con la página web, todo llega en inglés, con palabras técnicas y sin un precio claro.
            </p>
            <p>
              Soy Shender Ramos, ingeniero de software latino con más de 10 años de experiencia. Diseñé y construí la
              primera página web de Triple I Roadside Services, una compañía de grúas y asistencia en carretera que
              trabaja 24/7 en el Bronx, y la lancé a producción. La hice pensando en el teléfono: un toque para
              llamar al despacho, y páginas claras de servicios y cobertura.
            </p>
            <p>
              Hago páginas web, una recepcionista con IA que contesta en español o en inglés y agenda las citas,
              automatizaciones que reemplazan las hojas de cálculo y el desorden de WhatsApp, y apps. Sea un taller,
              una bodega, un salón o un contratista, la llamada, la cotización y los mensajes durante el trabajo
              pueden ser en español. La IA es la herramienta. El que revisa el trabajo y te contesta soy yo.
            </p>
          </div>

          <div className="space-y-6 mb-10">
            {FAQS_ES.map((f) => (
              <div key={f.question}>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{f.question}</h3>
                <p className="text-gray-700 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:[&>*]:whitespace-nowrap">
            <BookCallLink href={localizedBookingHref(BOOKING_HREF, 'es')} className={primaryBtn}>
              <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
              Agenda una llamada gratis de 15 min
            </BookCallLink>
            <a href={`tel:${COMPANY_PHONE}`} className={secondaryBtn}>
              <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
              Llama al {COMPANY_PHONE_DISPLAY}
            </a>
            <a href={whatsappHref('es')} target="_blank" rel="noopener noreferrer" className={whatsappBtn}>
              <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              Escríbeme por WhatsApp
            </a>
          </div>
          <p className="mt-4 text-gray-600">Sin presión. Si no soy el indicado para tu caso, te lo digo.</p>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="where">
        <Container maxWidth="4xl">
          <h2 id="where" className={h2}>
            Where we meet you
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            By phone, video and screen share, and in person when a project needs it.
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
