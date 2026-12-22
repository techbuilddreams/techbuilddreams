import type { Metadata } from 'next';
import { Calendar, Phone, Check } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { BookCallLink } from '@/components/ui/BookCallLink';
import { aiRescue } from '@/data/aiRescue';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '@/constants';
import { faqPageSchema, breadcrumbSchema } from '@/lib/schema';
import { shareMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  title: aiRescue.seo.title,
  description: aiRescue.seo.description,
  alternates: { canonical: '/ai-app-rescue' },
  ...shareMetadata({
    title: aiRescue.seo.title,
    description: aiRescue.seo.description,
    url: '/ai-app-rescue',
  }),
};

const faqSchema = faqPageSchema([...aiRescue.faqs]);
const crumbs = breadcrumbSchema([
  { name: 'Home', url: '/' },
  { name: 'AI App Rescue', url: '/ai-app-rescue' },
]);

function Ctas() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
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
  );
}

const h2 = 'text-3xl md:text-4xl font-bold text-gray-900 mb-8 tracking-tight';

export default function AiAppRescuePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <section className="pt-12 pb-16 md:pt-24 md:pb-24 bg-white">
        <Container maxWidth="4xl">
          <p className="text-sm md:text-base text-gray-600 font-medium mb-4">{aiRescue.eyebrow}</p>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.05] tracking-tight">
            {aiRescue.h1}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">{aiRescue.subhead}</p>
          <Ctas />
          <p className="text-sm text-gray-500 mt-4">{aiRescue.signature}</p>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="pains">
        <Container maxWidth="4xl">
          <h2 id="pains" className={h2}>
            Does any of this sound like you?
          </h2>
          <ul className="space-y-6">
            {aiRescue.pains.map((p) => (
              <li key={p.quote}>
                <p className="text-lg font-semibold text-gray-900">{p.quote}</p>
                <p className="text-gray-600">{p.label}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-lg text-gray-900">{aiRescue.painsClose}</p>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="audit">
        <Container maxWidth="4xl">
          <h2 id="audit" className={h2}>
            {aiRescue.audit.heading}
          </h2>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">{aiRescue.audit.fears}</p>
          {aiRescue.audit.answers.map((a) => (
            <p key={a} className="text-lg text-gray-700 mb-4 leading-relaxed">
              {a}
            </p>
          ))}
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="what-we-do">
        <Container>
          <h2 id="what-we-do" className={h2}>
            Three ways we help
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {aiRescue.offers.map((o) => (
              <div key={o.title} className="rounded-2xl border border-gray-200 bg-white p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{o.title}</h3>
                <p className="text-gray-600 leading-relaxed">{o.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-600 max-w-3xl">{aiRescue.honestLimit}</p>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="checklist">
        <Container>
          <h2 id="checklist" className={h2}>
            {aiRescue.checklist.heading}
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-3xl">{aiRescue.checklist.intro}</p>
          <ul className="grid md:grid-cols-2 gap-6">
            {aiRescue.checklist.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-3">{item.body}</p>
                <p className="text-gray-900 leading-relaxed">
                  <span className="font-semibold">How we test it: </span>
                  {item.test}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="example">
        <Container maxWidth="4xl">
          <h2 id="example" className={h2}>
            {aiRescue.example.heading}
          </h2>
          <p className="text-xl font-semibold text-gray-900 mb-2">{aiRescue.example.title}</p>
          <p className="text-sm text-gray-500 mb-8">{aiRescue.example.note}</p>
          <dl className="space-y-6">
            {aiRescue.example.stages.map((s) => (
              <div key={s.label} className="border-l-4 border-blue-700 pl-5">
                <dt className="text-sm font-semibold uppercase tracking-wide text-blue-700 mb-1">{s.label}</dt>
                <dd className="text-gray-700 leading-relaxed">{s.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="how">
        <Container maxWidth="4xl">
          <h2 id="how" className={h2}>
            How it works
          </h2>
          <ol className="space-y-8">
            {aiRescue.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="shrink-0 w-10 h-10 rounded-full bg-blue-700 text-white font-semibold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{s.title}</h3>
                  <p className="text-gray-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="access">
        <Container maxWidth="4xl">
          <h2 id="access" className={h2}>
            {aiRescue.access.heading}
          </h2>
          <p className="text-lg text-gray-700 mb-8">{aiRescue.access.intro}</p>
          <ul className="space-y-5">
            {aiRescue.access.items.map((item) => (
              <li key={item.title} className="flex gap-3">
                <Check className="w-5 h-5 text-green-700 mt-1 shrink-0" aria-hidden="true" />
                <p className="text-gray-700">
                  <strong className="text-gray-900">{item.title}</strong> {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20 bg-white" aria-labelledby="faq">
        <Container maxWidth="4xl">
          <h2 id="faq" className={h2}>
            Questions people ask
          </h2>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {aiRescue.faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="cursor-pointer list-none text-lg font-semibold text-gray-900">
                  {f.question}
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 bg-gray-50" aria-labelledby="close">
        <Container maxWidth="4xl">
          <h2 id="close" className={h2}>
            {aiRescue.close.heading}
          </h2>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">{aiRescue.close.body}</p>
          <Ctas />
          <p className="text-sm text-gray-500 mt-4">{aiRescue.close.small}</p>
        </Container>
      </section>
    </>
  );
}
