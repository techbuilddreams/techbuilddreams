# Plan: Google en español + local (Albany) — 2026-12-21

Owner rule (2026-12-21): **never remove something that ranks without replacing it with something better.** Enforced by `app/rankingGuard.test.tsx` — each GSC query on page 1 pins the words its page title must keep. Dropping one = edit that list on purpose, with GSC numbers.

Research: Especialista en SEO en español + Especialista en SEO local (sonnet, web search, 2026-12-21). Evidence vs inference is marked in their reports; volumes are NOT measured (no keyword tool) — validate in GSC after each page ships.

## Shipped this round (v2.7.0)
- WhatsApp on the same (800) number (owner: yes): mobile bar on every page (WhatsApp · Call · Book), /es hero, contact section. Pre-filled opener in EN/ES. SMS deliberately NOT added (owner: unknown if the number takes SMS).
- Ranking guard test.
- CTA-band contrast (branch fix/cta-contrast).

## Next, in order (each one = its own release, TDD, measured in GSC 4 weeks later)

| # | Page | Why first | Title (≤60) |
|---|------|-----------|-------------|
| 1 | `/albany-ny/mobile-app-development` | Already #1.8–4.4 for Albany app queries, 0 clicks; competition = directories + one out-of-town templated agency | Albany NY Mobile App Developer |
| 2 | `/es/recepcionista-virtual` | Spanish SERP = SaaS vendors, nobody for US owners; our core pain (missed calls) | Recepcionista virtual en español e inglés 24/7 |
| 3 | `/es/paginas-web-negocios-latinos` | "cuánto cuesta una página web" answered by LatAm prices in pesos; a US answer in dollars is open | Páginas web para negocios latinos en EE. UU. |
| 4 | `/es/rescate-de-apps` | Spanish SERP is only Fiverr gigs; English brand names (Lovable, Bolt, Replit, Cursor) stay in the title | Arreglamos tu app hecha con Lovable, Bolt o Cursor |
| 5 | `/albany-ny/ai-receptionist` | No local AI-receptionist builder ranks; competitors are call centers | AI Receptionist for Albany Businesses |
| 6 | `/capital-region` → web-design hub | Uses the 89-business audit (data only we have). Troy/Schenectady stay as sections here, NOT own pages, until GSC shows Troy/Schenectady impressions | Capital Region Web Design from $500 |

Rules for every new page (from the specialists + Google spam policy):
- **No doorway pages.** A city page must carry something only we have (audit data, portfolio, demo, local use cases). Never a city-name swap.
- Spanish written natively (Fable copywriter), tú, US Spanish ("teléfono", "página web", "app"); qualify every Spanish title for the US ("en EE. UU.", "negocios latinos", city). Avoid "gratis/garantizado/el mejor/100% automático".
- Each /es page gets an English pair + hreflang, or no hreflang at all.
- Copy rules: Albany as a market only ("atendemos negocios en la región de Albany"), never "based in"; no care-plan price; never "fixed".
- `Service` schema per page with `provider` → org `@id` and `areaServed` = that page's place only.

## Spanish blog/FAQ (after pages 2–4)
1. ¿Cuánto cuesta una página web para mi negocio en Estados Unidos? ("desde $500", cotización por escrito)
2. ¿Qué pasa con mis clientes cuando no contesto el teléfono?
3. Mi app hecha con Lovable se rompió: qué hacer antes de contratar a alguien
4. ¿Necesito una página web si ya tengo Instagram y WhatsApp?
5. ¿Puedo dejar el Excel? Cómo saber si tu negocio necesita automatizar

## Owner-only (biggest local levers, I can't do them)
1. Google reviews that name the service + city ("me hizo la app… en Albany") — 3 today, aim 10.
2. Clutch profile + 2 verified reviews (Clutch owns the Albany web/app results).
3. Capital Region Chamber, Rensselaer County Chamber (Troy), Yelp. Verify URLs before joining.
4. Confirm the (800) number is registered on WhatsApp Business — test the green button from a phone.

## Known gaps, deliberately not done yet
- Navbar/footer on /es are still English (the navbar shows "Call", not "Llamar"). Fix when the /es section grows (needs locale in the layout chrome).
- Blog post meta descriptions over 160 chars.
- IndexNow resubmits all URLs daily (works; spec prefers changed URLs only).

## Regional service-area pages (owner idea 2026-12-21, CTO recommendation)
One page per REGION, never per city (Google doorway policy). Each needs facts only the owner can give: real clients there, how often he is there in person, which business types. Without those facts the page is not built.

| Order | Region | Covers | URL | Why |
|---|---|---|---|---|
| 1 | Capital Region | Albany, Troy, Schenectady, Colonie, Latham, Clifton Park, Guilderland, Cohoes, Rensselaer | `/capital-region` (keep — already indexed) | Strongest GSC signal; strengthen, don't move |
| 2 | Boston / Massachusetts | Boston + metro | `/boston` | Owner is there often → a TRUE "in person" claim, rare for remote shops |
| 3 | Bronx & Westchester | Bronx, Yonkers, White Plains, New Rochelle | `/bronx-westchester` (+ Spanish-heavy) | Large Latino market; pairs with the /es plan |
| 4 | Miami / South Florida | Miami | `/miami` | LAST and only with real clients/visits. GSC: Miami queries pos 68–74, 0 clicks ever. Honest angle = origin story |

Rules: "in person when a project needs it" only where true; never "based in" (copyRules); `Service` schema with `areaServed` = that region; GBP service areas must match `business.serviceAreas` and these regions; add a `/service-areas` hub linking all regions only once 2+ region pages exist. Add each new page's winning queries to `app/rankingGuard.test.tsx` once GSC shows them.

### Status (2026-12-21, v2.8.0)
- `/capital-region` reinforced: title "Capital Region Web Design from $500", 89-business audit section (single source `src/data/capitalRegionAudit.ts`, test keeps it equal to the blog post), `Service` schema with `areaServed` = region cities.
- `/boston-merrimack-valley` built: one bilingual page (Spanish section `lang="es"`, no hreflang), Fable copy from owner facts only, `Service` + FAQ schema.
- Cities now carry `region` in `business.serviceAreas`; pages read them via `regionCities()`. Lawrence, Methuen, Haverhill, Lowell added → **owner: add those 4 to the GBP service areas** so site and GBP match.
- **Shipped v2.8.0 (2026-12-21)**, tag on `1a54b842`, smoke OK in prod (titles, lang=es, Service schema, audit, sitemap, llms.txt, footer v2.8.0). IndexNow picks the new URL up in its daily cron.
- Next: GSC check ~2027-01-18 for both pages (add winning queries to rankingGuard).

### Status (2026-12-21, v2.9.0 shipped)
- `/bronx-westchester` built: bilingual (Spanish `lang="es"`, no hreflang), Fable copy, `Service` (areaServed = Bronx, Yonkers, White Plains, New Rochelle) + FAQ schema, in sitemap. Proof = Triple I, linked to OUR case study, never to their live site.
- Triple I resolved (owner 2026-12-21): we built it in React and launched it; the client later took it over (live site is WordPress now, likely self-managed). Stack entry kept (it is what we shipped); new `handedOff` flag → case-study page says "now runs this site themselves" and the button reads "Visit their current site".
- ~~No visit-frequency claim~~ CORRECTED 2026-12-21: owner is in the Bronx in person **at least once a month** (often more). Claim exactly "at least once a month", never more, no personal reason. Test pins it.
- **Shipped v2.9.0 (2026-12-21)**, tag on `25a1b258`, smoke OK in prod (title, lang=es, Service schema, case-study link, no live-site link, handed-off note, sitemap). Next: `/service-areas` hub (3 regions exist now), GSC check ~2027-01-18.
- Parked: Bluestream Corporation (bluestream.ai), MA startup Shender worked for under contract — owner to ask its CEO before naming it anywhere. Naming a past employer factually ("I worked as an engineer for X") is generally fine; implying endorsement or a client relationship is not — get the OK.
- Pre-existing: `npm run lint` is broken (`next lint` removed in this Next version); `npx eslint` needs a flat config. Not fixed (separate concern).

**Owner inputs needed before building each region:** clients there (nameable?), visit frequency, target business types.

### Owner facts (2026-12-21) — the unique content for each region
- **Massachusetts → rename region "Boston & Merrimack Valley"** (Lawrence, Haverhill, Methuen, Lowell, Boston), URL `/boston-merrimack-valley` or `/massachusetts`. Shender grew up in **Lawrence, MA**, studied at **Northern Essex Community College** (already in Person schema `alumniOf`), has family in Lawrence and Boston, and is there **in person twice a month**. Lawrence is majority Latino → this page goes Spanish-heavy (pairs with /es). Order: move to #2, right after /capital-region. Copy: personal story is fine ("crecí en Lawrence, vengo dos veces al mes"); never "based in Lawrence". Past MA clients exist but are not current — do not name them.
- **Bronx & Westchester:** current client is **Triple I Roadside Services** (owner, 2026-12-21 — "Triple Rosetta" was a voice-typo). Already in the portfolio (`siteData.ts`, slug `triple-i-roadside`). **Owner confirmed 2026-12-21: OK to name it as a client** on the Bronx page, we built the **website**, live at https://tripleiroadsideservices.com (verified 200, title "Towing & Roadside Assistance Bronx, NY"). Cite it on the Bronx page. **Fix first:** the portfolio entry says stack "React, Static site generation, Vercel" but the live site is WordPress + Elementor — correct the entry (ask owner what we actually did) before citing it.
- **Miami:** no new facts → stays last / optional.
- **To-do with these pages:** add Lawrence, Haverhill, Methuen, Lowell to `business.serviceAreas` AND the GBP service areas (owner) so site, schema and Google Business Profile match.

### Status (2026-12-21, `/service-areas` hub — **shipped v2.10.0**, tag on `d064eee0`, smoke OK in prod)
- `/service-areas` hub: one card per region (cities + one proof line), remote-only areas (Miami, West New York) as a line with NO in-person promise, Spanish line `lang="es"` → /es. ItemList + Breadcrumb schema.
- Single source: `regions` in `src/data/business.ts` drives the hub, sitemap and llms.txt. New region = add the `RegionSlug`, tag the cities, add a `regions` entry, build `app/<slug>/page.tsx` (a test fails if the page file is missing).
- Region pages: breadcrumb now Home › Service areas › Region, plus a "See every area we serve" link. Footer links the hub.
- llms.txt now lists Boston and Bronx (it never did) and says "the Bronx".
- Rompedor (Opus) found no P0; its items 2–9 are fixed with tests (vacuous tests tightened, WCAG lang, list grammar, card-link a11y).
- **FIXED, shipped v2.11.0:** Boston/Bronx overlap 0.35 → 0.046 (Capital ≤ 0.055). Fable rewrote each page around its own angle — Boston = two languages + Lawrence; Bronx = phone-first business + Triple I + monthly visit. 3 cards each + link to /services; Tabla Jaladora line kept on Boston only. `app/regionPages.test.tsx` caps pairwise 5-gram Jaccard at 0.15, so a 4th region page can't be a copy. Was: Boston and Bronx pages share ~1/3 of their text (5-gram Jaccard 0.33: the "four problems" block, founder bio, Tabla Jaladora line, Spanish FAQ). Capital vs either ≈ 0.07. Doorway risk now that the hub lists them side by side. Recommendation: give each region its own services block (local examples) or cut the shared block to a link to /services, plus a test capping pairwise overlap (≤ 0.15). Its own release.
- Smoke OK in prod: 200, title, ItemList + Breadcrumb schema, region links, sitemap, llms.txt ("the Bronx"), hub link on region pages and footer, footer v2.10.0.

### Dominican Republic (owner, 2026-12-21) — hub card only, **shipped v2.11.0**
- Facts: DR Factory C+ (Santiago), JY Smart Solutions (Santo Domingo), TiendaCloud — all already public case studies. In the DR in person **at least every 2–3 months**.
- Owner chose: a card on `/service-areas` linking the 3 case studies; NO own DR page. A DR page = a new market (DOP vs USD pricing, Cardnet since Stripe doesn't serve DR, DGII) — decide those first.
- `abroadAreas` in business.ts → hub card, org schema `areaServed` Country, llms.txt. NOT in `serviceAreas` (that mirrors the US GBP).
- **Shipped v2.11.0 (2026-12-21)**, tag on `4e3f7bf6`, together with the Boston/Bronx overlap fix. Smoke OK in prod: DR card + 3 case-study links + cadence, org schema Country, llms.txt; Bronx monthly visit (EN/ES); no "Four problems" block left; all region URLs 200.
- Next: GSC check ~2027-01-18 for /service-areas, /boston-merrimack-valley, /bronx-westchester (add winning queries to rankingGuard). Open question to owner: a visit cadence for the Capital Region?
- **GSC 2026-12-21 (same day as ship):** all 3 URLs "unknown to Google" — expected: sitemap last read Dec 18, before they existed. Canonical host is `techbuilddreams.com` (no www; inspect that). Indexing requested for all 3 (priority crawl queue). Re-inspect ~2026-12-28: if still unknown, resubmit sitemap. Performance check stays ~2027-01-18.
