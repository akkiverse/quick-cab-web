# Quick Cab Service — website (Phase 1 prototype)

Premium, safety-first cab, transfer and pilgrim-tour service based in Deoghar, Jharkhand.
"Quick Cab Service" is a working name. This repository is the **Phase 1 prototype**: a
complete, labelled preview used to show partners how the business will look and work.

- **Phase and rules:** see `docs/PROJECT-STATE.md`
- **Owner's plain-language guide:** `docs/OWNER-GUIDE.md`
- **Demo walkthrough:** `docs/DEMO-SCRIPT.md`

## Stack

Next.js 16 (App Router, fully static) · TypeScript strict · Tailwind CSS v4 · lucide-react ·
self-hosted Mukta + Tiro Devanagari Hindi fonts (Hindi-ready) · Vitest. No database, no
trackers, no third-party scripts.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run lint` | ESLint (flat config, `eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Vitest: data, links, encoding, schema, prototype safeguards |
| `npm run build` | Static production build |
| `npm run check` | Full quality gate: lint → typecheck → build → tests (including checks on the built HTML) |
| `python3 scripts/smoke.py <url>` | Post-deploy smoke check (needs Python Playwright + Chrome) |

## Where things live

```
src/data/        ← every business fact: name, contact, fares, fleet, reviews, routes, tours, cities
  siteConfig.ts  ← mode ("prototype" | "live"), brand name, demo numbers, truth flags
src/lib/         ← whatsapp.ts (message builder), seo.ts, schema.ts, links.ts, og.tsx
src/components/  ← UI (booking widget, review demo, sections, illustrations)
src/app/         ← pages (all pre-rendered), robots, sitemap, OG images
tests/           ← Vitest suites
docs/            ← state, decisions, improvements, owner guide, demo script, image credits
```

**Renaming the business** = change `siteConfig.brandName` (and the glyph in
`src/components/ui/Wordmark.tsx` if the new brand has its own mark). Tests fail if the name
is hard-coded anywhere else.

**Demo numbers:** set `demoWhatsappNumber` (digits with country code) and `demoPhone`
(E.164) in `siteConfig.ts` to the owner's own numbers. Until then booking shows a preview
with "Copy details" and calling shows "Calling opens at launch".
