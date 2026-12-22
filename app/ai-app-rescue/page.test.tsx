import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import AiAppRescuePage, { metadata } from './page';
import { aiRescue } from '@/data/aiRescue';
import { BOOKING_HREF } from '@/lib/booking';
import { COMPANY_PHONE } from '@/constants';
import sitemap from '../sitemap';

const TITLE_SUFFIX = ' | Tech Build Dreams';
const html = renderToStaticMarkup(<AiAppRescuePage />);

describe('/ai-app-rescue metadata', () => {
  it('fits Google’s title and description limits, suffix included', () => {
    expect(String(metadata.title).length + TITLE_SUFFIX.length).toBeLessThanOrEqual(60);
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
  });

  it('is canonical and in the sitemap', () => {
    expect(metadata.alternates?.canonical).toBe('/ai-app-rescue');
    expect(sitemap().map((r) => r.url)).toContain('https://techbuilddreams.com/ai-app-rescue');
  });
});

describe('/ai-app-rescue page', () => {
  it('leads with the builder, not the code', () => {
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
    expect(h1).toBe('You built the app. We help you finish it.');
  });

  it('names their pain in their own words', () => {
    expect(aiRescue.pains.length).toBeGreaterThanOrEqual(5);
    for (const p of aiRescue.pains) expect(html).toContain(p.quote.replace(/'/g, '&#x27;'));
  });

  it('says the honest limit of a review', () => {
    expect(html).toContain('A review covers what we tested, not your whole app.');
  });

  it('never asks for passwords and keeps the owner in control', () => {
    expect(html).toMatch(/never your personal passwords/i);
    expect(html).toContain('Your project. Your permissions. Your control.');
  });

  it('offers both ways to reach us', () => {
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
  });

  it('ships FAQPage structured data that matches the visible FAQ', () => {
    const ld = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) =>
      JSON.parse(m[1]),
    );
    const faq = ld.find((d) => d['@type'] === 'FAQPage');
    expect(faq?.mainEntity).toHaveLength(aiRescue.faqs.length);
  });

  it('makes no unverifiable claims: no rescue counts, no RuntimeClear price, never "fixed price"', () => {
    expect(html).not.toMatch(/\$149|RuntimeClear|fixed price|apps rescued/i);
  });
});

// Owner 2026-12-21: name in-app subscriptions. We run two apps with them (FlexDash and
// Tabla Jaladora, RevenueCat on both), so this is experience, not a promise.
describe('/ai-app-rescue — in-app subscriptions', () => {
  const page = renderToStaticMarkup(<AiAppRescuePage />);

  it('names the store-subscription pain in the buyer’s words', () => {
    expect(aiRescue.pains.some((p) => /subscribe in the app/i.test(p.quote))).toBe(true);
  });

  it('answers "can you fix in-app subscriptions" with our own apps as the proof', () => {
    const faq = aiRescue.faqs.find((f) => /in-app subscriptions/i.test(f.question));
    expect(faq).toBeDefined();
    expect(faq!.answer).toMatch(/FlexDash/);
    expect(faq!.answer).toMatch(/Tabla Jaladora/);
    expect(faq!.answer).toMatch(/Restore purchases/);
    expect(faq!.answer).toMatch(/sandbox/i);
  });

  // Owner 2026-12-21; FlexDash has RevenueCat webhook handlers with tests (firebase/functions).
  it('says we wire the RevenueCat SDK and its webhooks, so the server knows who paid', () => {
    const faq = aiRescue.faqs.find((f) => /in-app subscriptions/i.test(f.question));
    expect(faq!.answer).toMatch(/RevenueCat/);
    expect(faq!.answer).toMatch(/webhooks?/i);
  });

  it('tests store purchases in sandbox, never with real money', () => {
    const item = aiRescue.access.items.find((i) => /payments/i.test(i.title));
    expect(item?.body).toMatch(/App Store and Google Play sandbox/);
  });

  it('shows it on the page and in the FAQ schema', () => {
    expect(page).toMatch(/in-app subscriptions/i);
    expect(page).toMatch(/"name":"Can you fix in-app subscriptions/);
  });
});
