import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone, Star, MapPin, MessageCircle } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { FounderCard } from '@/components/ui/FounderCard';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { proof } from '@/data/proof';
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
 * Owner fact (later the same day): in the Bronx in person at least once a month; claim exactly that.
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
    title: 'The customer is on the sidewalk with a phone, and needs you now',
    body: `A mobile-first website where calling you is one tap and the first screen says what you do and which neighborhoods you cover. That is how I built the Triple I site. Websites from ${usd}, quoted in writing before I start.`,
  },
  {
    title: 'The phone rings while you are under a car or out on a job',
    body: 'An AI receptionist picks up, in English or Spanish, asks what happened and where, and books the job or takes the message. At 2am too.',
  },
  {
    title: 'Google shows the shop two blocks away, not yours',
    body: 'A page for each service and each area you cover, so a search like "tire change near me" in the Bronx or Yonkers has a page of yours to land on. Triple I launched with that same structure: service pages and coverage pages.',
  },
];

const FAQS_ES = [
  {
    question: '¿Nos podemos ver en persona?',
    answer:
      'Sí. Estoy en el Bronx al menos una vez al mes, así que si algo de verdad hay que verlo en tu negocio, lo cuadramos para ese día. Lo demás se hace por llamada, video y compartiendo pantalla. ¿Qué parte crees que no se puede resolver por teléfono?',
  },
  {
    question: '¿Cuánto me va a costar?',
    answer: `Depende de lo que haga falta, y por eso no te doy un número a ciegas. El punto de partida para una página web es USD ${pricing.websiteFromUsd}; la recepcionista con IA y lo demás se cotizan por escrito después de una llamada gratis de 15 minutos. El precio lo conoces antes de que yo toque nada.`,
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
                The first website of a 24/7 Bronx towing company is my work: I designed it, built it and launched
                it. I&rsquo;m Shender Ramos, ten-plus years writing software, and I&rsquo;m in the Bronx at least once
                a month. I build call-first websites and AI phone answering for small businesses in the Bronx,
                Yonkers, White Plains and New Rochelle, in English or Spanish.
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
              contractor. The customer has a phone in hand and wants an answer now. I use AI tools to get the work
              done sooner. Nothing goes live until I have checked it myself, and your questions come to me, not to
              a bot.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="problems">
        <Container>
          <h2 id="problems" className={`${h2} mb-12`}>
            What I&rsquo;d build for a business that lives on its phone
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
            Have an app from Lovable, Bolt or Cursor that stalled?{' '}
            <Link href="/ai-app-rescue" className="text-blue-700 font-semibold hover:text-blue-800">
              App rescue is its own page →
            </Link>{' '}
            Everything else is under{' '}
            <Link href="/services" className="text-blue-700 font-semibold hover:text-blue-800">
              services
            </Link>
            .
          </p>
        </Container>
      </section>

      <section lang="es" className="py-20 bg-gray-50" aria-labelledby="espanol">
        <Container maxWidth="4xl">
          <h2 id="espanol" className={h2}>
            ¿Tienes un negocio en el Bronx, Yonkers o New Rochelle? Te atiendo en español.
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-10">
            <p>
              Parece que tu negocio vive del teléfono: si nadie contesta, el cliente llama al siguiente. Y casi
              siempre suena cuando menos puedes: con las manos ocupadas, manejando o de madrugada.
            </p>
            <p>
              Soy Shender Ramos, ingeniero de software latino con más de 10 años de experiencia. Diseñé y construí la
              primera página web de Triple I Roadside Services, una compañía de grúas y asistencia en carretera que
              trabaja 24/7 en el Bronx, y la lancé a producción. La hice pensando en el teléfono: un toque para
              llamar al despacho, y páginas claras de servicios y cobertura.
            </p>
            <p>
              Eso mismo hago para un negocio de aquí, sea un taller, una bodega, un salón o un contratista: una
              página web pensada para el celular, con el botón de llamar arriba y las zonas que cubres bien claras,
              y una recepcionista con IA que atiende cuando tú no puedes y anota qué pasó y dónde. La IA me ayuda a
              entregar antes. Quien revisa cada cosa antes de publicarla y quien te contesta soy yo.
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
          <p className="mt-4 text-gray-600">Si tu caso no es para mí, te lo digo en la misma llamada.</p>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="where">
        <Container maxWidth="4xl">
          <h2 id="where" className={h2}>
            In the Bronx at least once a month
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            That is when we can meet at your shop, your counter or your truck. Between those days the work keeps
            moving over calls, video and a shared screen, so nothing waits for my next trip.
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
