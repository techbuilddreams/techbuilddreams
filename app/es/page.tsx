import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone, Star, Globe } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { ICONS } from '@/components/ui/icons';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { proof, playStoreSummary, googleReviews } from '@/data/proof';
import { ReviewCard } from '@/components/sections/ReviewsSection';
import { ContactForm } from '@/components/sections/ContactForm';
import { BOOKING_HREF } from '@/lib/booking';
import { localizedBookingHref } from '@/lib/contact';
import { pricing } from '@/data/pricing';
import { faqPageSchema, breadcrumbSchema } from '@/lib/schema';
import type { IconKey } from '@/types';
import { shareMetadata } from '@/lib/seo';
import { FounderPhoto } from '@/components/ui/FounderPhoto';

/**
 * Spanish landing. Copy: docs/copy-v1-es.md (Fable copywriter), written for
 * Latino owners in the US, not translated. Treatment is "tú" (owner decision
 * 2026-12-21): tú on the marketing site, usted 1:1 (proposals, invoices, emails).
 */

const TITLE = 'Sitios web y recepcionista con IA';
const DESCRIPTION =
  'Recepcionista con IA que contesta 24/7 y sitios web desde USD 500 para negocios pequeños en EE. UU. Te atendemos en español. Llamada gratis de 15 minutos.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/es', languages: { en: '/', es: '/es', 'x-default': '/' } },
  ...shareMetadata({ title: TITLE, description: DESCRIPTION, url: '/es', locale: 'es_US' }),
};

const usd = (n: number) => `USD ${n.toLocaleString('en-US')}`;

const SERVICES: Array<{ icon: IconKey; title: string; body: string }> = [
  {
    icon: 'globe',
    title: 'Sitios web que aparecen en Google',
    body: 'Parece que tu sitio ya no representa al negocio que tienes hoy, o que nunca llegaste a tener uno. Hacemos un sitio rápido, que se ve bien en el teléfono y que Google puede encontrar cuando alguien busca lo que vendes cerca de ti.',
  },
  {
    icon: 'phoneCall',
    title: 'Una recepcionista con IA que contesta tus llamadas',
    body: 'Mientras atiendes a un cliente, otro llama y cuelga. La recepcionista contesta en español o en inglés, toma los datos y agenda la cita. Cuando la llamada necesita a una persona, te la pasa a ti.',
  },
  {
    icon: 'fileText',
    title: 'Automatizaciones que reemplazan las hojas de cálculo',
    body: 'Citas en un cuaderno, pedidos en WhatsApp, cuentas en Excel. Juntamos eso en una sola herramienta hecha para la forma en que tú trabajas, para que no copies lo mismo en tres lugares.',
  },
  {
    icon: 'smartphone',
    title: 'Apps, y rescate de apps hechas con IA',
    body: 'Apps para iPhone y Android cuando tu negocio de verdad necesita una. Y si ya empezaste la tuya con una herramienta de IA y se quedó a medias, la retomamos desde donde está.',
  },
];

const FAQS = [
  {
    question: '¿Cuánto cuesta?',
    answer: `Los sitios web empiezan en ${usd(pricing.websiteFromUsd)}. El plan de mantenimiento mensual, para sitios y apps, va en la misma cotización por escrito. Para lo demás (recepcionista con IA, automatizaciones, apps) recibes una cotización por escrito después de una llamada gratis de 15 minutos. Sin cobro por hora. Ves el precio antes de que empiece cualquier trabajo.`,
  },
  {
    question: '¿Cuánto tiempo toma?',
    answer:
      'Depende de lo que haya que construir, y por eso no ponemos aquí un número que después no podamos cumplir. La cotización trae el plazo por escrito. Si algo nos detiene, por ejemplo un acceso que falta, te avisamos y ajustamos la fecha.',
  },
  {
    question: '¿Hablan español de verdad?',
    answer:
      'Sí. Es justo preguntarlo: muchas páginas dicen "hablamos español" y después te atiende un traductor automático. Aquí el español no es un servicio aparte. Shender es latino y habla español. La llamada, la cotización y los mensajes durante el trabajo pueden ser en español, y tu sitio o tu app se entregan en el idioma de tus clientes, o en los dos.',
  },
  {
    question: '¿Qué pasa si mi desarrollador anterior desapareció?',
    answer:
      'Pasa más de lo que crees, y no es culpa tuya. Lo primero es ver qué tienes en tus manos: el dominio, el hospedaje, el código y las cuentas. Revisamos si lo que dejó el equipo de desarrollo anterior se puede usar, y te decimos lo que encontramos antes de comprometernos a nada. Si un acceso se perdió, te explicamos cómo pedirlo de vuelta como dueño. De aquí en adelante, todo queda a tu nombre.',
  },
  {
    question: '¿Usan IA?',
    answer:
      'Sí, y lo decimos sin rodeos. La IA es el cómo: nos permite trabajar más rápido. El quién es Shender, un ingeniero con más de 10 años de experiencia que decide qué se construye, lo prueba y responde por el resultado. No se entrega nada que una persona no haya revisado.',
  },
];

const faqSchema = faqPageSchema(FAQS);
const crumbs = breadcrumbSchema([
  { name: 'Inicio', url: '/' },
  { name: 'Español', url: '/es' },
]);

/** Verbatim Spanish Google reviews; the English ones live on the home page. */
const SPANISH_REVIEWS = googleReviews.filter((r) => r.lang === 'es');

// scroll-mt: the sticky nav links to these ids and would cover the heading otherwise.
const h2 = 'text-3xl md:text-4xl font-bold text-gray-900 mb-8 tracking-tight scroll-mt-24';

const BOOKING_ES = localizedBookingHref(BOOKING_HREF, 'es');

function Ctas() {
  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:[&>*]:whitespace-nowrap">
      <BookCallLink href={BOOKING_ES} className="bg-blue-700 text-white px-7 py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center">
        <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
        Agenda una llamada gratis de 15 min
      </BookCallLink>
      <a
        href={`tel:${COMPANY_PHONE}`}
        className="border border-gray-300 text-gray-900 px-7 py-4 rounded-full font-semibold hover:border-blue-700 hover:text-blue-700 transition-colors flex items-center justify-center"
      >
        <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
        Llama al {COMPANY_PHONE_DISPLAY}
      </a>
    </div>
  );
}

export default function SpanishPage() {
  return (
    <div lang="es">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <section className="pt-12 pb-16 md:pt-24 md:pb-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-base md:text-lg text-gray-600 font-medium mb-4">
                ¿Se te van llamadas mientras estás trabajando o atendiendo a un cliente?
              </p>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.05] tracking-tight">
                Deja de perder clientes por llamadas que nadie contesta.
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-4 leading-relaxed">
                Una recepcionista con IA contesta el teléfono de tu negocio 24/7, en español o en
                inglés: toma los datos de quien llama, agenda la cita y le manda un texto a quien colgó.
              </p>
              <p className="text-base text-gray-600 mb-8">
                ¿Quieres que también te encuentren en Google? Te hacemos el sitio web. Y te atendemos
                en español: la llamada, la cotización y el trabajo terminado.
              </p>
              <Ctas />
              <p className="text-sm text-gray-500 mt-4">
                Sin presión. Si no somos los indicados para tu caso, te lo decimos.
              </p>
            </div>

            <aside className="rounded-3xl border border-gray-200 bg-gray-50 p-8">
              <FounderPhoto locale="es" preload />
              <p className="text-lg text-gray-900 leading-relaxed mb-4">
                Soy <strong>Shender Ramos</strong>, ingeniero de software con más de 10 años
                publicando aplicaciones que la gente usa todos los días. La IA es la herramienta con la
                que trabajo más rápido. Yo reviso cada cambio, y hablas conmigo.
              </p>
              <p className="flex items-start text-sm text-gray-600">
                <Globe className="w-4 h-4 mr-1.5 mt-0.5 shrink-0" aria-hidden="true" />
                Trabajo remoto en todo EE. UU. · en persona cuando el proyecto lo necesita
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="servicios">
        <Container>
          <h2 id="servicios" className={h2}>
            Cuatro cosas que hacemos por tu negocio
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <div key={s.title} className="rounded-2xl border border-gray-200 bg-white p-8">
                  <Icon className="w-7 h-7 text-blue-700 mb-4" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{s.body}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="precios">
        <Container>
          <h2 id="precios" className={h2}>
            Lo que cuesta, antes de que preguntes
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl">
            Es probable que ya te haya pasado: pides un precio y te contestan &ldquo;depende&rdquo;.
            Aquí van los números que sí podemos darte hoy.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-gray-200 p-8">
              <h3 className="font-semibold text-gray-900 mb-2">Sitio web</h3>
              <p className="mb-3">
                <span className="text-sm text-gray-500">desde </span>
                <span className="text-4xl font-bold text-gray-900">{usd(pricing.websiteFromUsd)}</span>
              </p>
              <p className="text-gray-600">Los sitios más grandes llevan cotización por escrito.</p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-8">
              <h3 className="font-semibold text-gray-900 mb-2">Plan de mantenimiento para sitios y apps</h3>
              <p className="mb-3 text-2xl font-bold text-gray-900">Se cotiza con tu proyecto</p>
              <p className="text-gray-600">
                Actualizaciones, seguridad, copias de respaldo, monitoreo y cambios pequeños. En
                apps, también las versiones para App Store y Google Play y los cambios de iOS y
                Android. Las funciones nuevas se cotizan aparte.
              </p>
            </div>
            <div className="rounded-2xl border border-gray-200 p-8">
              <h3 className="font-semibold text-gray-900 mb-2">Todo lo demás</h3>
              <p className="mb-3 text-2xl font-bold text-gray-900">Cotización por escrito</p>
              <p className="text-gray-600">
                Después de una llamada gratis de 15 minutos. Sin cobro por hora.
              </p>
            </div>
          </div>
          <p className="mt-8 text-gray-600">
            La cotización llega antes de empezar. Sólo cambia si cambia lo que pediste, y primero lo
            acordamos contigo.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-blue-950 text-white" aria-labelledby="ia">
        <Container maxWidth="4xl">
          <h2 id="ia" className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
            ¿Lo construiste con IA y dejó de funcionar?
          </h2>
          <div className="space-y-4 text-lg text-blue-100 leading-relaxed mb-8">
            <p>Hiciste una app de verdad con Lovable, Bolt o Replit. Esa era la parte difícil.</p>
            <p>Ahora cada arreglo rompe otra cosa, y los créditos se siguen gastando.</p>
            <p>
              Parece que no necesitas a alguien que te diga que hay que empezar de cero. Necesitas a
              alguien que encuentre qué es lo que falla y te ayude a lanzarla.
            </p>
            <p>Creado con IA. Verificado con experiencia.</p>
          </div>
          <BookCallLink href={BOOKING_ES} className="inline-flex items-center bg-white text-blue-950 px-7 py-4 rounded-full font-semibold hover:bg-blue-50 transition-colors">
            Cuéntanos dónde se trabó
          </BookCallLink>
          <p className="text-sm text-blue-200 mt-4">
            Tu proyecto. Tus permisos. Tú decides. Nunca te pedimos tus contraseñas.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="prueba">
        <Container maxWidth="4xl">
          <h2 id="prueba" className={h2}>
            Lo que puedes comprobar tú mismo
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Somos una empresa pequeña y no vamos a aparentar otra cosa. {proof.google.reviewCount}{' '}
            reseñas son pocas. Son reales, y puedes leerlas.
          </p>
          {SPANISH_REVIEWS.map((r) => (
            <div key={r.author} className="mb-8">
              <ReviewCard review={r} locale="es" />
            </div>
          ))}
          <ul className="space-y-3 text-gray-700">
            <li>
              <a href={proof.google.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-gray-900">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                <strong className="text-gray-900">{proof.google.rating}</strong> en Google (
                {proof.google.reviewCount} reseñas)
              </a>
            </li>
            <li>
              <a href={proof.tablaJaladora.href} target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
                <strong className="text-gray-900">{proof.tablaJaladora.name}</strong> (nuestra app):{' '}
                {playStoreSummary(proof.tablaJaladora, 'es')}
              </a>
            </li>
            <li>
              <Link href="/portfolio/flexdash" className="hover:text-gray-900">
                <strong className="text-gray-900">FlexDash</strong> (nuestra app): disponible en iOS y Android
              </Link>
            </li>
          </ul>
          <p className="mt-8 text-gray-700">
            ¿Tu negocio está en el Bronx o en Westchester? Allí diseñamos y lanzamos la primera página
            web de Triple I Roadside Services, una compañía de grúas.{' '}
            <Link
              href="/bronx-westchester#espanol"
              className="text-blue-700 font-semibold hover:text-blue-800"
            >
              Lee lo que hacemos en el Bronx y Westchester
            </Link>
            .
          </p>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="preguntas">
        <Container maxWidth="4xl">
          <h2 id="preguntas" className={h2}>
            Preguntas frecuentes
          </h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {FAQS.map((f) => (
              <details key={f.question} className="py-5">
                <summary className="cursor-pointer list-none text-lg font-semibold text-gray-900">
                  {f.question}
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="cierre">
        <Container maxWidth="4xl">
          <h2 id="cierre" className={h2}>
            ¿Sería mala idea hablar 15 minutos antes de decidir nada?
          </h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Nos cuentas qué es lo que te está quitando tiempo o clientes. Te decimos qué haríamos
            primero y si somos los indicados. Si la respuesta es &ldquo;todavía no&rdquo;, es una
            buena respuesta.
          </p>
          <Ctas />
        </Container>
      </section>

      <section id="contacto" className="py-20 bg-gray-50 scroll-mt-24" aria-label="Formulario de contacto">
        <Container maxWidth="4xl">
          <ContactForm locale="es" />
        </Container>
      </section>
    </div>
  );
}
