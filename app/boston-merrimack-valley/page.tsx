import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone, Star, MapPin, MessageCircle } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { FounderCard } from '@/components/ui/FounderCard';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { proof, playStoreSummary } from '@/data/proof';
import { business, regionCities } from '@/data/business';
import { pricing } from '@/data/pricing';
import { BOOKING_HREF } from '@/lib/booking';
import { localizedBookingHref, whatsappHref } from '@/lib/contact';
import { breadcrumbSchema, faqPageSchema, serviceSchema } from '@/lib/schema';
import { shareMetadata } from '@/lib/seo';

/**
 * Regional page #2 (docs/plan-seo-local-es-2026-12.md). Copy: Fable copywriter,
 * 2026-12-21, from owner facts only: Shender grew up in Lawrence, studied at
 * Northern Essex CC, family in Lawrence and Boston, there about twice a month.
 * One bilingual page (Spanish section marked lang="es"), so no hreflang.
 * Past Massachusetts clients exist but are not named (owner).
 */

const TITLE = 'Boston & Merrimack Valley Websites & AI';
const DESCRIPTION =
  'Websites from $500, AI receptionists and app fixes for small businesses in Lawrence, Lowell and Boston. By an engineer from Lawrence. English or Spanish.';
const URL = '/boston-merrimack-valley';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  ...shareMetadata({ title: TITLE, description: DESCRIPTION, url: URL }),
};

const CITIES = regionCities('boston-merrimack-valley');
const usd = `$${pricing.websiteFromUsd}`;

const crumbs = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'Service areas', url: '/service-areas' },
  { name: 'Boston & Merrimack Valley, MA', url: URL },
]);

const service = serviceSchema({
  id: `https://techbuilddreams.com${URL}#service`,
  name: 'Websites, AI receptionists and apps for Merrimack Valley and Boston small businesses',
  url: URL,
  description: DESCRIPTION,
  serviceType: 'Web design and AI receptionist',
  category: 'Software for small businesses',
  audience: 'Small businesses',
  priceMin: pricing.websiteFromUsd,
  areaServed: { state: 'Massachusetts', cities: CITIES },
});

const PROBLEMS = [
  {
    title: 'Your customers search in two languages, and your website speaks one',
    body: `A fast website in English and Spanish, with the Spanish written by a native speaker instead of a translation plugin, so Google can match it to someone in Lawrence, Methuen or Lowell looking for what you do in either language. Websites from ${usd}; you get a written quote before any work starts.`,
  },
  {
    title: 'A caller starts in Spanish and lands in an English voicemail',
    body: 'An AI receptionist that answers in the language the caller uses, takes down what they need and books the appointment. The owner at the counter no longer has to choose between the customer in front of them and the one on the line.',
  },
  {
    title: 'Some things are easier to explain across a table',
    body: 'Most of the work happens by phone, video and screen share. But I am in Lawrence and Boston about twice a month, and a few things go faster standing in your shop: how orders come in, where the appointment book lives, what gets typed twice.',
  },
];

const FAQS_ES = [
  {
    question: '¿Vienes en persona?',
    answer:
      'Casi todo se resuelve por teléfono, video y pantalla compartida. Estoy en Lawrence y en Boston unas dos veces al mes, y cuando un proyecto lo necesita nos sentamos en tu negocio. ¿Qué tendríamos que ver juntos para que valga la visita?',
  },
  {
    question: '¿Cuánto cuesta una página web?',
    answer: `Desde USD ${pricing.websiteFromUsd}. Lo demás depende de lo que necesite tu negocio: en la llamada gratis de 15 minutos me cuentas qué pasa y después te mando una cotización por escrito, en español. Nada empieza hasta que hayas visto el precio.`,
  },
  {
    question: '¿Hablas español de verdad?',
    answer:
      'Sí, y es justo preguntarlo: muchas páginas dicen "hablamos español" y después te atiende un traductor automático. Soy latino y crecí en Lawrence. Me puedes escribir por WhatsApp en español, y la llamada también es en español.',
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

export default function BostonMerrimackValleyPage() {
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
                From Lawrence to Boston, a website people find and a phone that gets answered.
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                I grew up in Lawrence, studied at {business.founder.alumniOf}, and I&rsquo;m back about twice a month.
                I&rsquo;m Shender Ramos, a software engineer, and I build websites and phone answering that work in
                both English and Spanish for small businesses from Lawrence and Lowell to Boston.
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

      <section className="py-20 bg-gray-50" aria-labelledby="why">
        <Container maxWidth="4xl">
          <h2 id="why" className={h2}>
            I grew up in Lawrence, and I keep coming back.
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            <p>
              I grew up in Lawrence and earned two associate degrees, in Computer Science and in Information
              Technology, at {business.founder.alumniOf}. My family is still in Lawrence and Boston, so I&rsquo;m
              back about twice a month.
            </p>
            <p>
              I&rsquo;ve been a software engineer for more than 10 years, and my own apps are live on the App Store
              and Google Play.{' '}
              <a
                href={proof.tablaJaladora.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:text-blue-800"
              >
                {proof.tablaJaladora.name}: {playStoreSummary(proof.tablaJaladora, 'en')}
              </a>
              .
            </p>
            <p>
              I know the kind of business that fills Essex Street and the old mill buildings along the Merrimack:
              the owner answers the phone, works the counter, and does the books at night. I use AI to build faster
              than one engineer used to. The quote, the decisions and the replies still come from me, in Spanish if
              that is how you run your day.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="problems">
        <Container>
          <h2 id="problems" className={`${h2} mb-12`}>
            What I&rsquo;d look at first in a business that sells in two languages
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
            Automations, a stalled app, a new iPhone or Android app?{' '}
            <Link href="/services" className="text-blue-700 font-semibold hover:text-blue-800">
              The full list of services is here →
            </Link>
          </p>
        </Container>
      </section>

      <section lang="es" className="py-20 bg-gray-50" aria-labelledby="espanol">
        <Container maxWidth="4xl">
          <h2 id="espanol" className={h2}>
            ¿Tienes un negocio en Lawrence, Methuen o Haverhill? Hablemos en español.
          </h2>
          <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-10">
            <p>
              Parece que ya te ha pasado: buscas ayuda con la página web o con el teléfono del negocio, y todo llega
              en inglés, con palabras técnicas y sin un precio claro.
            </p>
            <p>
              Soy Shender Ramos, ingeniero de software latino, y crecí en Lawrence. Estudié en{' '}
              {business.founder.alumniOf} y mi familia sigue en Lawrence y en Boston, así que vuelvo unas dos veces
              al mes.
            </p>
            <p>
              En Lawrence el español se oye en la calle, en el mostrador y en el teléfono. Por eso lo primero que
              armo aquí es lo que tu cliente ve y oye: una página web que se lee bien en los dos idiomas y una
              recepcionista con IA que contesta en el idioma en que le hablan y agenda la cita. La IA me deja
              avanzar más rápido; la cotización, las decisiones y las respuestas salen de mí. Y si hace falta, lo
              vemos sentados en tu negocio la próxima vez que yo esté por allá.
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
            By phone, video and screen share — and in person when a project needs it. I&rsquo;m in Lawrence and
            Boston about twice a month.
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
