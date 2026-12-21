# AI-visibility + SEO re-audit — 2026-12-21

Live = v2.6.0 · dddda63. Checklist from memory `project-ai-visibility-reaudit` (due 2026-11-30).

## Checklist results

| # | Item | Result |
|---|------|--------|
| 1 | Schema validity | **Rich Results Test on `/` (2026-12-21): 3 valid items — Breadcrumbs, Local business, Organization; only non-critical warnings. No change needed.** JSON-LD parses on 11 pages; @graph = LocalBusiness+ProfessionalService, Person, WebSite, plus FAQPage / Service / BlogPosting / BreadcrumbList / ProfilePage per page. **Risk:** `LocalBusiness` with `address` = country only (remote-first, v2.4.2). Google's LocalBusiness rich result requires a full PostalAddress — run Rich Results Test on `/`; if it flags it, drop `LocalBusiness` from `@type` and keep `ProfessionalService`+`Organization`… (ProfessionalService is itself a LocalBusiness subtype — decide after the test). |
| 2 | sameAs | GBP (maps.app.goo.gl short link), LinkedIn, IG, FB, YouTube. Missing: Clutch/UpCity/DesignRush (not created), founder LinkedIn/GitHub (`business.founder.sameAs` TODO). Short GBP link works but a `?cid=` URL is the stable form. |
| 3 | Sitemap parity | ✅ Every `app/**/page.tsx` route is in `app/sitemap.ts` (29 URLs live). |
| 4 | IndexNow | Endpoint live (401 unauth), key file 200, `CRON_SECRET` is set in prod (a `Bearer undefined` probe → 401). **Not provable:** Vercel team slug is now `techbuilddreams` (MCP works with it); Hobby keeps runtime logs ~1h and the route logged nothing. v2.6.1 adds a structured `{event:'indexnow'}` log line and fails closed when `CRON_SECRET` is unset (was a `Bearer undefined` bypass in code). Owner: Vercel → Logs → Crons. Note: it resubmits all 29 URLs daily; IndexNow asks for changed URLs only. |
| 5 | AI crawler allowlist | **Wrong token:** `Googlebot-Extended` should be `Google-Extended`. `Claude-Web`/`anthropic-ai` are legacy; current: `ClaudeBot`, `Claude-SearchBot`, `Claude-User`. Missing: `OAI-SearchBot`, `Perplexity-User`, `Applebot-Extended`. (`User-agent: *` already allows all, so this is signalling, not access.) |
| 6 | NAP | Site: phone (800) 301-6584, hours M–F 9–6 / Sat 9–4 / Sun 12–4, no address (remote-first). GBP last verified 2026-09-12 matching. Owner to-do from v2.4.2 still open: GBP service areas = `business.serviceAreas` (16 cities). |
| 7 | Direct-answer hero | **Regressed.** Hero H1/paragraph no longer contain "Tech Build Dreams is…" — the brand name never appears in the hero text. |

## Mobile (Lighthouse 12, mobile emulation, local run)

| Page | Perf | A11y | Best | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| / | 98 | 96 | 100 | 92 | 2.3 s | 0 |
| /es | 100 | 96 | 100 | 100 | 1.4 s | 0 |
| /ai-app-rescue | 100 | 96 | 100 | 100 | 1.1 s | 0 |

Only failures: 4× "Learn more" link text on home service cards (SEO), low contrast on `(optional)` label and footer version line. Brotli/gzip on.

## Search Console (3 months to 2026-12-19)

9 clicks · 585 impressions · 1.5% CTR · **avg position 17.4** (was 48.7 in Oct, 60.5 in Aug). Indexed **12** (was 10); 11 discovered-not-indexed, 5 crawled-not-indexed.

Queries that matter:

| Query family | Impr | Pos | Read |
|---|---|---|---|
| mobile app development company / developers in **albany** (4 variants) | 53 | 1.8–4.4 | Top 3, **0 clicks**. Snippet doesn't say Albany. Biggest quick win. |
| custom software application development services / custom web application development company / custom development company | 50 | 1.6–7.4 | Page 1, 0 clicks. Snippet/title match. |
| custom software development albany / software development albany ny | 8 | 1.5–2.2 | Same as Albany above. |
| custom software development miami / software developers miami | 56 | 68–74 | Dead after remote-first. Accept. |
| ¿quién desarrolla software a la medida para negocios latinos…? / "who builds custom software for hispanic-owned businesses" | 3 | 1.0 | AI-style questions; we win them. More Spanish/Latino pages = more of these. |

Pages: `/` 338 impr, `/about` 168, `/services/ai-voice-agents` 58, `/services` 41, `/portfolio/tiendacloud` 35. New pages (`/es`, `/ai-app-rescue`, `/capital-region`) have no data yet.

## Not checkable by me
- Cron firing (Vercel logs, 403).
- Keyword volumes (no Keyword Planner access).

## Corrections
- hreflang en↔es WAS live (my first grep looked for the wrong attribute order). `/es` content already sits in `<div lang="es">`; the shared `<html lang="en">` stays — Google detects language from content.

## Shipped in v2.6.1
- Albany back in mobile-apps and web-development titles, snippets and page body (it left in v2.4.2; GSC still shows those queries at #2). Miami stays out (0 clicks ever, pos ~70). Copy rule now: Albany allowed as a market, never "based in".
- Titles: no duplicated brand, all ≤65 chars rendered; blog posts ≤60 via `seoTitle`; portfolio/blog descriptions ≤160.
- Hero: "Tech Build Dreams builds websites…" subject sentence back.
- Service cards: "More on <service>" instead of "Learn more".
- robots.txt: current tokens (Google-Extended, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, Perplexity-User, Applebot-Extended, Bingbot).
- Contrast: form "(optional)" and footer version line.
- Guards: `app/seoTargets.test.tsx`, `app/api/indexnow/route.test.ts`.

## Measure against (re-check ~2027-01-21)
Albany mobile-app family: 53 impr, pos 1.8–4.4, **0 clicks**. Custom software family: 50 impr, pos 1.6–7.4, **0 clicks**. Site: 9 clicks / 585 impr / pos 17.4 / 12 indexed.
