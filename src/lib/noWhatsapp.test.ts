import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import * as contact from './contact';
import { actionBarLabels } from './locale';

/**
 * Owner 2026-12-21: our number is a toll-free 1-800, and WhatsApp does not work with it.
 * Every wa.me link sent visitors to a dead chat. Offer call, booking and the form only.
 */
const WHATSAPP_INVITE = /wa\.me|on WhatsApp|por WhatsApp|>WhatsApp</i;

describe('no WhatsApp contact anywhere', () => {
  it.each([
    ['/es', () => import('../../app/es/page')],
    ['/bronx-westchester', () => import('../../app/bronx-westchester/page')],
    ['/boston-merrimack-valley', () => import('../../app/boston-merrimack-valley/page')],
    ['contact section', async () => ({ default: (await import('../components/sections/ContactSection')).ContactSection })],
    ['mobile action bar', async () => ({ default: (await import('../components/layout/MobileActionBar')).MobileActionBar })],
  ])('%s does not invite people to WhatsApp', async (_name, load) => {
    const Page = (await load()).default as React.FC;
    expect(renderToStaticMarkup(createElement(Page))).not.toMatch(WHATSAPP_INVITE);
  });

  it('the WhatsApp link builder is gone, so nobody re-adds it by accident', () => {
    expect('whatsappHref' in contact).toBe(false);
  });

  it('the action bar has no WhatsApp label', () => {
    expect(actionBarLabels('en')).not.toHaveProperty('whatsapp');
    expect(actionBarLabels('es')).not.toHaveProperty('whatsapp');
  });
});
