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
    // Google Play has license testers, not sandbox accounts (breaker 2026-12-21).
    expect(faq!.answer).not.toMatch(/Google Play sandbox/);
  });

  // Owner 2026-12-21; FlexDash has RevenueCat webhook handlers with tests (firebase/functions).
  it('says we wire the RevenueCat SDK and its webhooks, so the server knows who paid', () => {
    const faq = aiRescue.faqs.find((f) => /in-app subscriptions/i.test(f.question));
    expect(faq!.answer).toMatch(/RevenueCat/);
    expect(faq!.answer).toMatch(/webhooks?/i);
  });

  it('tests store purchases in sandbox, never with real money', () => {
    const item = aiRescue.access.items.find((i) => /payments/i.test(i.title));
    expect(item?.body).toMatch(/Apple sandbox accounts and Google Play license testers/);
  });

  it('shows it on the page and in the FAQ schema', () => {
    expect(page).toMatch(/in-app subscriptions/i);
    expect(page).toMatch(/"name":"Can you fix in-app subscriptions/);
  });
});

// Backlog 4 (persona Priya, 2026-12-21): a technical founder found 0× Supabase, Stripe,
// webhook, RLS, key rotation, and no worked example. Price range stays an owner call.
describe('/ai-app-rescue — named checklist', () => {
  const page = renderToStaticMarkup(<AiAppRescuePage />);
  const section = page.match(/<section[^>]*aria-labelledby="checklist"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';

  it('has its own section with a heading', () => {
    expect(section).toMatch(/<h2 id="checklist"/);
    expect(aiRescue.checklist.items.length).toBeGreaterThanOrEqual(5);
  });

  it.each([
    ['Supabase', /Supabase/],
    ['Row Level Security', /Row Level Security/],
    ['Stripe', /Stripe/],
    ['webhook', /webhook/i],
    ['webhook signature', /signature/i],
    ['duplicate events', /twice|duplicate/i],
    ['leaked keys', /service_role|secret key/i],
    ['key rotation', /rotat/i],
    ['environment variables', /environment variables/i],
    ['sign-in redirect URLs', /redirect URL/i],
  ])('names %s by its real name', (_, re) => {
    expect(section).toMatch(re);
  });

  // Breaker 2026-12-21 (mutant M3): keywords passed whatever the sentence meant.
  it('pins the meaning, not just the keyword', () => {
    // M3b: whole sentences, so a "not" wrapped around a keyword fails.
    expect(section).toMatch(/It has to be set up for live mode, check Stripe’s signature, and find the user/);
    expect(section).toMatch(/the event arriving twice changes nothing\. The example/);
    expect(section).toMatch(/read and change another/);
    expect(section).toMatch(/upgrade our own plan/);
    expect(section).toMatch(/Site URL/);
    expect(section).toMatch(/sign in with Google/);
    expect(section).toMatch(/sk_test_/);
  });

  // Rotating needs admin on the client's dashboards; the page promises least access.
  it('has the owner rotate keys in their own dashboard, with us guiding', () => {
    expect(section).toMatch(/walk you through rotating it in your own dashboard/);
    expect(section).not.toMatch(/we rotate it/i);
    // M7: rotating must never turn into asking for their password or key.
    expect(section).not.toMatch(/your password|send us (your|the) key/i);
    // A secret key in a shipped phone app breaks it on rotation: plan the update first.
    expect(section).toMatch(/plan the store update before the old key is revoked/);
  });

  // M4: removing an item left "all six" on the page.
  it('hard-codes no item count', () => {
    expect(aiRescue.checklist.intro).not.toMatch(/\b(five|six|seven|eight)\b|\b\d+\b/i);
  });

  it('makes no frequency claim we cannot back up', () => {
    expect(section).not.toMatch(/most often/i);
  });

  it('says how each item is tested, not only what it is called', () => {
    for (const item of aiRescue.checklist.items) {
      expect(item.test.length, item.title).toBeGreaterThan(40);
      expect(item.test, item.title).toMatch(/^We /);
      expect(section).toContain(item.title.replace(/'/g, '&#x27;'));
      expect(section).toContain(item.test.replace(/'/g, '&#x27;'));
    }
  });
});

describe('/ai-app-rescue — worked example', () => {
  const page = renderToStaticMarkup(<AiAppRescuePage />);
  const section = page.match(/<section[^>]*aria-labelledby="example"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';

  it('walks one bug from symptom to proof, rendered', () => {
    expect(section).toMatch(/<h2 id="example"/);
    const labels = aiRescue.example.stages.map((s) => s.label);
    expect(labels).toEqual(['What you see', 'What we found', 'What we changed', 'How we proved it']);
    // M1: assert the RENDERED section, not the data file.
    expect(section).toContain(aiRescue.example.title);
    for (const s of aiRescue.example.stages) {
      expect(section).toContain(s.label);
      expect(section).toContain(s.body);
    }
  });

  it('proves the payment fix the way the Fix & launch card promises', () => {
    const proof = aiRescue.example.stages.at(-1)!.body;
    expect(proof).toMatch(/one charge/i);
    expect(proof).toMatch(/sign(s|ed)? out/i);
    expect(proof).toMatch(/with a test card/i);
    // M5: never test with a card on the live account.
    expect(proof).not.toMatch(/test card on (your|the) live/i);
    // M5b: the test-mode run is stated first, and plainly.
    expect(proof.startsWith('In test mode, with a test card: one charge')).toBe(true);
  });

  // Breaker finding 1: the bug was live-only, so a test-mode run alone proves nothing about it.
  it('checks the live endpoint too, since the bug was live-only', () => {
    const proof = aiRescue.example.stages.at(-1)!.body;
    expect(proof).toMatch(/live-mode endpoint/);
    expect(proof).toMatch(/its own signing secret/);
    // We confirm the secret is set, never read it (page promises: never your secret keys).
    expect(proof).toMatch(/we check it’s there, not what it is/);
    expect(proof).toMatch(/delivery log/);
  });

  // It is a composite of a common failure, not a client story: no names, no "a client".
  it('is labelled as an illustration, never presented as a client case', () => {
    expect(section).toMatch(/not a client story/i);
    expect(section).not.toMatch(/our client|a client of ours|customer of ours/i);
    // M2: no invented specifics (who, where, when).
    expect(section).not.toMatch(
      /hired us|worked with|we helped|had this|last (spring|summer|fall|winter|year|month)|a (founder|client|customer|business) in|in (New York|Boston|the Bronx|Albany)/i,
    );
  });
});

describe('/ai-app-rescue — still no price', () => {
  it('publishes no dollar figure (owner call, backlog 4)', () => {
    const page = renderToStaticMarkup(<AiAppRescuePage />);
    expect(page).not.toMatch(/[$€£]\s?\d|\d+\s?(USD|dollars|k\b)/i);
  });
});
