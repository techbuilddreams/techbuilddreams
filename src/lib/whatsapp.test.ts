import { describe, it, expect } from 'vitest';
import { whatsappHref } from './contact';
import { COMPANY_PHONE } from '../constants';

describe('whatsappHref', () => {
  it('opens a chat with the same number Google has (NAP), digits only', () => {
    const url = new URL(whatsappHref('en'));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${COMPANY_PHONE.replace(/\D/g, '')}`);
  });

  it('pre-fills a short opener in the visitor’s language', () => {
    expect(new URL(whatsappHref('en')).searchParams.get('text')).toMatch(/^Hi/);
    expect(new URL(whatsappHref('es')).searchParams.get('text')).toMatch(/^Hola/);
  });
});

describe('WhatsApp is offered where people decide to reach out', () => {
  it('/es hero CTAs and the contact section link to wa.me', async () => {
    const { renderToStaticMarkup } = await import('react-dom/server');
    const { createElement } = await import('react');
    const Es = (await import('../../app/es/page')).default;
    const { ContactSection } = await import('../components/sections/ContactSection');
    expect(renderToStaticMarkup(createElement(Es))).toContain('https://wa.me/18003016584?text=Hola');
    expect(renderToStaticMarkup(createElement(ContactSection))).toContain('https://wa.me/18003016584?text=Hi');
  });
});
