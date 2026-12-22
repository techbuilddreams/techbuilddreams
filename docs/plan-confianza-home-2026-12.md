# Plan: home that sells trust, not adjectives — 2026-12-21

Owner goal (2026-12-21): "we sell experience, security and trust… without the page feeling overloaded."
Specialists (Fable, opposing angles): **Especialista en confianza** (add every earned signal) vs.
**Especialista en UX** (cut repetition). Reports were ephemeral; the synthesis below is the decision record.

## Where they agree (do it)
- Today: 11 sections, ~18,000px on a phone; Values and Process repeat the same promises; "written quote" ×10.
- Proof sits at #6–7, after pricing. It moves up, right after Services.
- One "how we work and what protects you" section: Process absorbs Values + a one-band price line
  (two of three pricing cards have no price). Promote "We never ask for your passwords" out of the rescue teaser.
- The portfolio stops showing all 10 projects on home (incl. the personal blog). 3–4 + link to /portfolio.
- Nothing that ranks is removed without replacement: pull GSC queries for `/` first; keep all 9 FAQs and the
  "Latino-Owned" wording; `portfolioItemListSchema` must match what home shows.

## Where they disagreed → CTO call
| Topic | Confianza | UX | Decision |
|---|---|---|---|
| App-store reviews on home | one labelled FlexDash quote | none; stat line only | **Stat lines on home, under "Apps we built and run"; the quote goes on the FlexDash case study.** They vouch for the product, not for hiring us. |
| About section | cut | keep short, no stat tiles | **Keep short** (person behind the promise; carries Latino-owned wording). |
| Reviews position | #2 | #4 inside Proof | **#3, inside Proof, right after Services** — visitor learns what we do, then sees who vouches. |
| Pricing | separate, after proof | one band in How it works | **One band** inside How it works. |

## Target home (8 sections)
1. Hero — on phones bring the founder's face + one proof line into the first screen; 2 proof lines, not 3.
2. Services — keep H2, descriptions, links; drop feature bullets.
3. Proof — 2 Google reviews · "Built for clients" (JY Smart, DR Factory C+, Triple I) · "Apps we built and run" (FlexDash, TiendaCloud, Tabla Jaladora, public store figures) · link to all work.
4. AI rescue teaser — unchanged.
5. How we work and what protects you — 4 steps, each with its promise; price band; "we never ask for your passwords".
6. Founder — short; no stat tiles.
7. FAQ — all 9.
8. Contact — one reassurance line by the form (you talk to Shender, Google rating link).

## Shipped on the way
- v2.12.1 (branch `fix/tabla-jaladora-public-figures`): Tabla Jaladora figures now match the PUBLIC Play listing
  (4.4★ · 157 reviews · 10K+ downloads). Site showed Play Console numbers a visitor could not verify.

## Owner, not code (the biggest lever)
- 3 Google reviews is the ceiling. Ask EVERY client (JY Smart, DR Factory C+, Triple I…) for one — FTC-safe:
  ask all, offer nothing, don't filter who gets the link. Reply to Emilio Yang's review.
- Confirm reviewers are unrelated before quoting: "GlowWave Beauty" (5★ on both our Play apps), "Dejas245" (App Store, FlexDash).

## Deliberately NOT doing
- No Review/AggregateRating schema (self-serving). No badge walls, carousels, or "trusted by" logo strips.
- No Gabriel Ramos review on the page (possible relative).

## Persona test 2026-12-21 (v2.12.1 live) — 5 agents, different models, knew nothing about us
Mike (plumber, Albany, haiku) · Yanelis (Dominican restaurant, Bronx, fable) · Priya (Lovable founder, sonnet) ·
Denise (burned salon owner, Lowell, opus, told to find reasons NOT to hire) · Carlos (bilingual tax office, Lawrence, sonnet).
Trap: WebFetch summarises pages, so persona quotes can be invented ("based in Capital Region" was). Every item
below was re-checked against live HTML before it went in.

**Verdict:** 4 of 5 would contact (all as a call/WhatsApp, none would book). Strongest assets they named on their
own: "code, domain and accounts in your name", "a written quote before any work", a real person + photo, "no hourly
billing", the /es FAQ "¿Hablan español de verdad?", rescue page's "an invitation, not a password".

### Backlog, by damage (each its own release, TDD)
1. ~~**Portfolio honesty**~~ SHIPPED v2.13.0 2026-12-21 (tag v2.13.0, prod smoke OK):
   `relationship: client|own` on every entry; /portfolio + home split; case-study badge; llms/ai.txt tags;
   hero + /es say "our app"; personal blog out of the portfolio. Home shows 3 clients + 3 own apps.
   Same branch: /ai-app-rescue names in-app subscriptions (owner ask), proof = FlexDash + Tabla Jaladora
   (RevenueCat SDK + restore purchases; RevenueCat webhooks with tests in flexhelper/firebase/functions — owner confirmed).
   Open: Nurivion outcome says "serving real small-business customers" — owner to confirm or soften.
   Original note — /portfolio says "shipped for clients across the US" but FlexDash, Tabla Jaladora,
   TiendaCloud are OUR products. Split "Built for clients" / "Apps we built and run". (Denise; = plan section 3)
2. ~~**"If we disappear" box**~~ SHIPPED v2.14.0 2026-12-21 (tag v2.14.0, prod smoke OK): box inside
   "How We Work Together" (ProcessSection), data `continuity` in siteData. Says: accounts in client's name
   ("On custom builds"), we join as collaborator, keys in env vars, never ask for passwords, response tiers
   (4 business h / 1 / 2–3 days) "on a care plan". Test forbids deposit/refund/%/cancel until owner gives them.
   STILL OWNER: deposit %, payment schedule, care-plan cancellation; confirm "in your name" covers $500 site
   (then drop "On custom builds" here, in values and processSteps); confirm publishing the contract's
   response tiers publicly is OK.
   Original note — (Denise #1, Mike #1): say what is already true — the client owns every account
   (domain registrar, GitHub, hosting); we join as collaborator; keys live in env vars, never in the repo;
   response times. Owner must give: deposit %, payment schedule, cancellation terms of the care plan.
   Also: "in your name" today says "on custom builds" — owner to confirm it covers the $500 site.
3. ~~**/es is a dead end**~~ SHIPPED v2.15.0 2026-12-21 (tag v2.15.0, prod smoke OK): nav + footer read the path
   (`chromeCopy()` in src/lib/locale.ts; Footer = server shell + client FooterView so the build label keeps
   the server env); on /es every link stays on /es except one "English" (lang="en"). Emilio's review on /es
   (home keeps both). Link to /bronx-westchester#espanol. English footer text identical. Rompedor de /es (2 rounds)
   found: client-clock year (#418 from 2027-01-01), Spanish nav on /es/* 404, anchors under sticky nav — all fixed. NOT done: service cards
   still link nowhere; service pages English-only; 0× "restaurante" (that is backlog 7).
   Original note — (Yanelis): nav + footer in English ("Let's Talk", "Fractional CTO", "Capital Region, NY"),
   service cards link nowhere, service pages are English-only, 0× "restaurante"/"Bronx", named reviews not on /es.
   Minimum: Spanish nav/footer on /es, Emilio Yang's review on /es, link /bronx-westchester. (Reverses the
   "reviews home only" choice for /es: Emilio's review is Spanish, so /es is its natural home — still 1 place per language.)
4. ~~**AI rescue page lacks specifics**~~ SHIPPED v2.16.0 2026-12-21 (tag v2.16.0, prod smoke OK). /ai-app-rescue gets "What we check first" (6 items: Supabase RLS read+write incl.
   self-upgrading plan; leaked keys — owner rotates in own dashboard, we guide; Stripe webhook live mode/signature/
   duplicates; Supabase Site URL fallback + Google consent "Testing"; env vars by sk_test_/sk_live_ prefix; in-app
   subs with Apple sandbox + Google Play license testers) and one worked example (paid but still free; labelled
   composite, not a client story; proof covers the live-mode endpoint). Rompedor de copy técnico (opus, 2 rounds):
   12 mutants, all killed after test fixes. Tests forbid any price ($ € £ USD k).
   STILL OWNER: price range; whether to keep the claim "we see apps built with AI tools break" (we have own apps,
   no rescue clients named). Not done: access section does not list App Store Connect / Play Console / host
   dashboard invites, which the checklist's tests imply.
   Original note — (Priya): 0× Supabase, Stripe, webhook, RLS, key rotation; no price range,
   no worked example. Add a named checklist and one worked example; price range = owner call.
5. ~~**One entry door**~~ SHIPPED v2.17.0 2026-12-21 (tag v2.17.0, main=d1602dfe, prod smoke OK: /, /es,
   receptionist page, rescue, services 200; footer v2.17.0). Hero / and /es: H1 "Stop losing customers to missed calls." / "Deja de perder
   clientes por llamadas que nadie contesta."; receptionist first, website second, link to the receptionist page
   (EN only: /es links stay on /es); no price line in the hero; rescue only in nav + teaser + own page.
   Root meta/OG/Twitter and /es description lead with the receptionist (/es title kept: it ranks).
   Rompedor de copy (opus): no unbacked claims; "every call"/"never miss" removed from receptionist page H1,
   OG and JSON-LD and from the Services subtitle; 20/20 mutants killed (app/oneDoor.test.tsx + hero tests).
   NOT done: hero proof is still our own apps, none backs the receptionist (needs a receptionist client
   or a demo call = owner); services order unchanged (shared with /services); regional page H1s unchanged.
   Original note — (4/5 confused by 5 services; friend's note 2026-12-21 says the same): for local businesses
   the AI receptionist is what makes them call (Mike, Carlos). Recommendation: hero speaks only to local
   businesses; receptionist as the lead; rescue keeps nav + own page + distribution on Reddit/Lovable/Bolt
   communities (not Google Maps).
6. **Receptionist price** (Mike, Carlos, Yanelis): "usage that scales" reads as February-bill risk. Owner call:
   publish a typical monthly range or a cap.
   **BLOCKED on Nurivion (2026-12-21).** The receptionist product IS Nurivion voice (Twilio + OpenAI Realtime,
   `ai-voice-service`), gated to the Professional plan — but `VOICE_ENABLED=false` in its config ("Voice is NOT
   offered"). Do not publish a price for something that does not answer today. Owner is doing Nurivion fixes first.
   Facts read from Nurivion code: Starter $99, Professional $249 (`app/core/config.py` defaults; README's $29/$79
   is stale). Estimated cost/min (code estimate, not measured): mini ~$0.04, full ~$0.10 incl. Twilio $0.014 →
   1,000 min ≈ $43 / $102. CTO proposal, owner to confirm: "From $249/mo, 1,000 minutes included; never billed for
   extra minutes without your approval, alert at 80%; setup quoted in writing" (setup = where client needs vary).
   Open for owner: (1) $249 is the real voice price? (2) 1,000 min + approval cap OK? (3) voice turned on in prod
   first. Before publishing: check real per-call cost in Nurivion logs (`realtime_call_cost`) vs the estimate.
7. Trades/restaurant examples on the receptionist page (Mike: no plumbing proof; Yanelis: "I take orders, not
   appointments"). Timeline ("your phone answers in X days") — owner to confirm a real number.

### Owner, not code
- **Google Maps pin is in the ocean** (34.25,-75.53, off North Carolina; Denise also got 46.42,-129.94).
  Service-area business with hidden address — fix the pin/service area in GBP. Prospects who click see water.
- Reviews: keep asking every client (in progress). Reply to Emilio Yang.
- One-person risk (Carlos: "if he's sick in March?") — decide whether to say anything (backup, response tiers).
