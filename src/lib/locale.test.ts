import { describe, it, expect } from 'vitest';
import { localeFromPath, actionBarLabels, chromeCopy } from './locale';

describe('localeFromPath', () => {
  it('is Spanish only on /es itself (the one Spanish page)', () => {
    expect(localeFromPath('/es')).toBe('es');
    expect(localeFromPath('/es/')).toBe('es');
    // Rompedor de /es: /es/foo serves the English 404; calling it Spanish flipped the nav on hydration.
    expect(localeFromPath('/es/anything')).toBe('en');
    expect(localeFromPath('/')).toBe('en');
    expect(localeFromPath('/escape-room')).toBe('en');
    expect(localeFromPath(null)).toBe('en');
  });
});

describe('actionBarLabels', () => {
  it('speaks the page’s language', () => {
    expect(actionBarLabels('en')).toEqual({ call: 'Call', book: 'Book a call' });
    expect(actionBarLabels('es')).toEqual({ call: 'Llamar', book: 'Agendar llamada' });
  });
});

describe('chromeCopy — nav and footer speak the page’s language (Yanelis, persona test 2026-12-21)', () => {
  const es = chromeCopy('es');
  const en = chromeCopy('en');

  it('keeps every Spanish nav link on /es, except the one labelled English', () => {
    for (const l of es.nav) {
      if (l.lang === 'en') expect(l.href).toBe('/');
      else expect(l.href.startsWith('/es')).toBe(true);
    }
    expect(es.nav.some((l) => l.lang === 'en')).toBe(true);
  });

  it('sends the Spanish CTA and logo to Spanish destinations', () => {
    expect(es.cta.href).toBe('/es#contacto');
    expect(es.homeHref).toBe('/es');
    expect(es.cta.label).toBe('Hablemos');
  });

  it('leaves the English chrome exactly as it ranks today', () => {
    expect(en.nav.map((l) => l.href)).toEqual([
      '/services', '/ai-app-rescue', '/portfolio', '/about', '/blog', '/es',
    ]);
    expect(en.cta).toEqual({ href: '/contact', label: 'Let’s Talk' });
    expect(en.homeHref).toBe('/');
  });

  it('has no English leftovers in the Spanish footer', () => {
    const text = JSON.stringify(es.footer);
    expect(text).not.toMatch(/Capital Region|Fractional CTO|Let’s Talk|Services|Company/);
    expect(es.footer.links.some((l) => l.href.startsWith('/bronx-westchester'))).toBe(true);
  });
});

describe('chromeCopy — Bronx link lands on the Spanish section', () => {
  it('points at /bronx-westchester#espanol', () => {
    expect(chromeCopy('es').footer.links.map((l) => l.href)).toContain('/bronx-westchester#espanol');
  });
});
