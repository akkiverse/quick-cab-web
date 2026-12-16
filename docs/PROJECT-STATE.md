# Project state

**CURRENT PHASE: 1 (Prototype)**

| Item | Value |
|---|---|
| `siteConfig.mode` | `"prototype"` |
| Production URL | https://quick-cab-web.vercel.app |
| Vercel project | `quick-cab-web` (team akkiverse), production branch `main`; Deployment Protection: previews only |
| Brand | "Quick Cab Service" (working name). Shortlist 16 Dec 2026: Palki (first choice), Sahyatri (backup), pending the owner's trademark and domain checks. No rename on `main` without the owner's approval |
| Search engines | Blocked: noindex meta + `X-Robots-Tag` header + `robots.txt` disallow + empty sitemap |
| Demo WhatsApp number | not set (booking shows a preview with "Copy details") |
| Demo call number | not set (Call shows "Calling opens at launch") |
| Last production release | 0.1.4, 16 December 2026 |
| Demo freeze | off |

## Rules while in Phase 1

- Stay in Phase 1 until the owner sends a message containing **"Start Phase 2"**.
- Publish straight to `main` once the quality gate passes, unless the owner asks for a preview
  or has called a demo freeze.
- Never remove the Sample / Sample fares / Planned standard labels, the banner or noindex.
- Real-world facts stay real and sourced (sources are listed on each page and in `src/data/`).

## What Phase 2 changes (summary)

See the project's "03 Phase 2 Live Site Spec" §0. In short: tag `prototype-v1`, keep a
`prototype` branch, set `mode: "live"`, delete sample reviews, load real fares, fleet,
numbers and truth flags, prune city pages to real bases, connect the domain on Vercel Pro.
