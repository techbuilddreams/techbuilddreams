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
