import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import SpanishPage, { metadata } from './page';
import { metadata as rootMetadata } from '../layout';
import { metadata as homeMetadata } from '../page';
import { BOOKING_HREF } from '@/lib/booking';
import { localizedBookingHref } from '@/lib/contact';
import { proof, playStoreSummary, googleReviews } from '@/data/proof';
import { COMPANY_PHONE, GOOGLE_BUSINESS_PROFILE } from '@/constants';
import sitemap from '../sitemap';

const html = renderToStaticMarkup(<SpanishPage />);

describe('/es', () => {
  it('declares Spanish content for the page body', () => {
    // React hoists <link rel="preload"> (the hero photo) into <head>; static markup prepends it.
    expect(html.replace(/^(<link [^>]*\/>)+/, '')).toMatch(/^<div lang="es"/);
  });

  it('fits title/description limits, is canonical and in the sitemap', () => {
    expect(String(metadata.title).length + ' | Tech Build Dreams'.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.alternates?.canonical).toBe('/es');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/es');
  });

  it('links English and Spanish both ways with hreflang (only now that /es exists)', () => {
    expect(metadata.alternates?.languages).toMatchObject({ en: '/', es: '/es' });
    expect(rootMetadata.alternates?.languages).toMatchObject({ en: '/', es: '/es' });
    // Home sets its own `alternates`, which REPLACES the root's — so it must repeat them.
    expect(homeMetadata.alternates?.languages).toMatchObject({ en: '/', es: '/es' });
  });

  it('has a Spanish H1 and Spanish CTAs to the same booking and phone', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toContain('Deja de perder clientes por llamadas que nadie contesta.');
    expect(html).toContain('Agenda una llamada gratis de 15 min');
    expect(html).toContain(`href="${localizedBookingHref(BOOKING_HREF, 'es')}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });

  it('uses the same price anchors and real proof', () => {
    expect(html).toContain('USD 500');
    expect(html).not.toContain('USD 100');
    expect(html).toContain(`href="${GOOGLE_BUSINESS_PROFILE}"`);
  });

  it('never promises a fixed price and does not offer unconfirmed references', () => {
    expect(html).not.toMatch(/precio fijo/i);
    expect(html).not.toMatch(/pídelo en la llamada/i);
  });

  // QA finding 4 / Rompedor 4: "Agenda" used to land on the English /contact page.
  it('has its own Spanish contact form, and booking falls back to it, never to English /contact', () => {
    expect(html).toContain('id="contacto"');
    expect(html).toContain('Tu nombre');
    expect(html).toContain('Enviar mensaje');
    if (BOOKING_HREF === '/contact') expect(html).not.toContain('href="/contact"');
  });

  // QA finding 7: hard-coded figures could drift from proof.ts.
  it('takes the proof figures from proof.ts, in Spanish', () => {
    expect(html).toContain(playStoreSummary(proof.tablaJaladora, 'es'));
    // Figures must match the PUBLIC Play listing (it says "Downloads"), not Play Console.
    expect(html).not.toContain('17K');
    expect(html).not.toContain('4.58');
  });

  // Rompedor finding 5: an absolute nobody has verified in Spanish yet.
  it('does not promise to answer every single call', () => {
    expect(html).not.toMatch(/cada llamada/i);
  });
});

describe('/es founder card', () => {
  it('shows the real photo with Spanish alt text, not the SR monogram', () => {
    expect(html).toMatch(/<img[^>]*alt="Shender Ramos, fundador de Tech Build Dreams, en su escritorio"[^>]*>/);
    expect(html).toContain('shender-ramos-founder.jpg');
    expect(html).not.toMatch(/>SR<\/div>/);
  });
});

describe('/es precios', () => {
  it('el plan de mantenimiento cubre sitios y apps, sin número', () => {
    expect(html).toContain('Plan de mantenimiento para sitios y apps');
    expect(html).toMatch(/App Store y Google Play/);
    expect(html).not.toMatch(/al mes/);
    expect(html).toContain('USD 500');
  });
});

describe('/es — las apps de prueba son nuestras', () => {
  it('Tabla Jaladora y FlexDash dicen "nuestra app"', () => {
    expect(html).toMatch(/Tabla Jaladora<\/strong>\s*\(nuestra app\)/);
    expect(html).toMatch(/FlexDash<\/strong>\s*\(nuestra app\)/);
  });
});

// Backlog 3 (Yanelis): /es was a dead end. Emilio Yang's review is in Spanish, so /es is its home.
describe('/es — prueba en español y salida a la página regional', () => {
  const escape = (t: string) => renderToStaticMarkup(<>{t}</>);
  const es = googleReviews.filter((r) => r.lang === 'es');

  it('muestra las reseñas en español, palabra por palabra, marcadas lang="es"', () => {
    expect(es.length).toBeGreaterThan(0);
    for (const r of es) {
      expect(html).toContain(escape(r.text));
      expect(html).toContain(r.author);
    }
    expect(html).toContain('<blockquote lang="es"');
  });

  it('no repite las reseñas en inglés', () => {
    for (const r of googleReviews.filter((x) => x.lang === 'en')) {
      expect(html).not.toContain(escape(r.text));
    }
  });

  it('enlaza la parte en español de la página del Bronx y Westchester', () => {
    expect(html).toContain('href="/bronx-westchester#espanol"');
  });

  // Rompedor de /es: the nav now points at these ids; without scroll-mt the sticky nav hides them.
  it('cada ancla del nav deja el título visible bajo el nav fijo', () => {
    for (const id of ['servicios', 'precios', 'prueba', 'preguntas', 'contacto']) {
      expect(html).toMatch(new RegExp(`id="${id}"[^>]*class="[^"]*scroll-mt-24|class="[^"]*scroll-mt-24[^"]*"[^>]*id="${id}"`));
    }
  });
});

// Backlog 5: same single door as the English hero.
describe('/es hero has one entry door', () => {
  // The sales column only: the founder card beside it says "publicando aplicaciones" on purpose.
  const hero = html.match(/<section[^>]*>(.*?)<aside/s)?.[1] ?? '';
  const text = hero.replace(/<[^>]+>/g, ' ');

  it('leads with the receptionist, open 24/7, website second', () => {
    expect(text).toMatch(/recepcionista con IA/);
    expect(text).toContain('24/7');
    expect(text.indexOf('recepcionista')).toBeLessThan(text.search(/sitio web/i));
  });

  it('does not list app rescue, apps or automations in the hero', () => {
    expect(text).not.toMatch(/hecha con (IA|inteligencia)|rescat|arregl|automatizaci|\bapps?\b|aplicaci/i);
  });

  it('shows no price and no unverified absolute in the hero', () => {
    expect(text).not.toMatch(/(\$|USD)\s?\d/);
    expect(text).not.toMatch(/nunca (pierdas|se pierde)|todas las llamadas|cada llamada|100%/i);
  });

  it('uses natural Spanish for the text-back', () => {
    expect(text).toContain('le manda un texto a quien colgó');
  });
});
