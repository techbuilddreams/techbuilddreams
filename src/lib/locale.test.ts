import { describe, it, expect } from 'vitest';
import { localeFromPath, actionBarLabels } from './locale';

describe('localeFromPath', () => {
  it('is Spanish only under /es', () => {
    expect(localeFromPath('/es')).toBe('es');
    expect(localeFromPath('/es/')).toBe('es');
    expect(localeFromPath('/es/anything')).toBe('es');
    expect(localeFromPath('/')).toBe('en');
    expect(localeFromPath('/escape-room')).toBe('en');
    expect(localeFromPath(null)).toBe('en');
  });
});

describe('actionBarLabels', () => {
  it('speaks the page’s language', () => {
    expect(actionBarLabels('en')).toEqual({ call: 'Call', book: 'Book a call', whatsapp: 'WhatsApp' });
    expect(actionBarLabels('es')).toEqual({ call: 'Llamar', book: 'Agendar llamada', whatsapp: 'WhatsApp' });
  });
});
