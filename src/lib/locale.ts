export type Locale = 'en' | 'es';

/**
 * Spanish is /es itself — the one Spanish page. /es/anything is the English 404, so a prefix
 * match flipped its nav to Spanish on hydration (React #418). Widen this when /es/* pages exist.
 */
export function localeFromPath(pathname: string | null | undefined): Locale {
  return pathname === '/es' || pathname === '/es/' ? 'es' : 'en';
}

export function actionBarLabels(locale: Locale): { call: string; book: string } {
  return locale === 'es'
    ? { call: 'Llamar', book: 'Agendar llamada' }
    : { call: 'Call', book: 'Book a call' };
}

export interface ChromeLink {
  href: string;
  label: string;
  /** Set when the link leads to a page in the other language. */
  lang?: Locale;
}

export interface ChromeCopy {
  homeHref: string;
  homeLabel: string;
  nav: ChromeLink[];
  cta: ChromeLink;
  call: string;
  callAria: string;
  menuOpen: string;
  menuClose: string;
  footer: {
    blurb: string;
    reach: string;
    linksTitle: string;
    links: ChromeLink[];
    whereTitle: string;
    where: string;
    tagline: string;
    /** "on" / "en" in "Tech Build Dreams on LinkedIn". */
    socialOn: string;
  };
}

/**
 * Nav and footer copy per language. Spanish keeps the visitor on /es (anchors) and
 * names the one way out to English, so /es is not a dead end into English pages.
 * The English footer keeps its own markup (service + company columns that rank); its
 * blurb/reach/tagline come from here so the two languages stay side by side.
 */
export function chromeCopy(locale: Locale): ChromeCopy {
  if (locale === 'es') {
    return {
      homeHref: '/es',
      homeLabel: 'Inicio de Tech Build Dreams',
      nav: [
        { href: '/es#servicios', label: 'Servicios' },
        { href: '/es#precios', label: 'Precios' },
        { href: '/es#prueba', label: 'Reseñas' },
        { href: '/es#preguntas', label: 'Preguntas' },
        { href: '/', label: 'English', lang: 'en' },
      ],
      cta: { href: '/es#contacto', label: 'Hablemos' },
      call: 'Llamar',
      callAria: 'Llamar al',
      menuOpen: 'Abrir menú',
      menuClose: 'Cerrar menú',
      footer: {
        blurb:
          'Sitios web, recepcionista con IA, automatizaciones y apps para negocios pequeños, y rescate de apps hechas con IA. Te atendemos en español.',
        reach: 'Español e inglés · Remoto en todo EE. UU.',
        linksTitle: 'En esta página',
        links: [
          { href: '/es#servicios', label: 'Lo que hacemos' },
          { href: '/es#precios', label: 'Lo que cuesta' },
          { href: '/es#preguntas', label: 'Preguntas frecuentes' },
          { href: '/es#contacto', label: 'Escríbenos' },
          { href: '/bronx-westchester#espanol', label: 'Bronx y Westchester' },
          { href: '/', label: 'English', lang: 'en' },
        ],
        whereTitle: 'Dónde trabajamos',
        where: 'Remoto en todo EE. UU., y en persona cuando el proyecto lo necesita.',
        tagline: 'Tecnología que construye sueños.',
        socialOn: 'en',
      },
    };
  }
  return {
    homeHref: '/',
    homeLabel: 'Tech Build Dreams home',
    nav: [
      { href: '/services', label: 'Services' },
      { href: '/ai-app-rescue', label: 'AI App Rescue' },
      { href: '/portfolio', label: 'Our Work' },
      { href: '/about', label: 'About' },
      { href: '/blog', label: 'Blog' },
      { href: '/es', label: 'Español', lang: 'es' },
    ],
    cta: { href: '/contact', label: 'Let’s Talk' },
    call: 'Call',
    callAria: 'Call',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    footer: {
      blurb:
        'Websites, AI receptionists, automations, and apps for small businesses, plus rescue for apps built with AI tools. English or Spanish.',
      reach: 'English & Spanish · Capital Region, NY · Remote across the US',
      linksTitle: 'Services',
      links: [],
      whereTitle: 'Where we work',
      where: '',
      tagline: 'Building technology that builds dreams.',
      socialOn: 'on',
    },
  };
}
