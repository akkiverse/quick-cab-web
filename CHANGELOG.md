# Changelog

## 0.1.4 — 16 December 2026

- Docs only, no change to the site: naming shortlist and go-live notes recorded in `docs/IMPROVEMENTS.md` and `docs/PROJECT-STATE.md`.

## 0.1.3 — 15 December 2026

- Clicking Home or the logo now shows a fresh booking form. Half-filled details come back only when you use the browser's Back button.
- Smoke script checks both behaviours; 4 new unit tests.

## 0.1.2 — 15 December 2026

- The dated announcement bar now re-checks today's date in the browser, so campaigns (like the Shravani Mela 2027 banner from 20 May) start and end on time without a redeploy.
- Demo script wording updated to match.

## 0.1.1 — 15 December 2026

- Fix: the floating "Book on WhatsApp" button now hides while the page's booking form is on screen.
- Add the 5-minute demo script with partner questions and answers (`docs/DEMO-SCRIPT.md`).
- Record the production URL and Vercel settings in `docs/PROJECT-STATE.md`; smoke script checks the floating button.

## 0.1.0 — 15 December 2026 — Phase 1 prototype

First production release of the prototype preview.

- Home, locations (8), routes (12), tours (5), fleet, reviews, about, booking policy,
  partner-with-us, about-this-prototype, contact, privacy and 404 pages, all pre-rendered.
- Booking demo: trip-type tabs, presets, flight/train tracking field, car, passengers,
  bags, return trip, guide add-on; builds the exact WhatsApp message Phase 2 will send,
  with a booking reference (QC-MMDD-XXXX). Query-string and "Book this" prefill.
- Review demo with consent step; saves only in the visitor's browser.
- Partner page with expression-of-interest messages for car owners, drivers, guides,
  hotels and investors, and a growth roadmap.
- Prototype safeguards: banner on every page, noindex/nofollow meta and X-Robots-Tag,
  robots.txt disallows all, empty sitemap, every review tagged Sample, sample fares and
  planned standards labelled, no review schema.
- Researched, sourced place facts (distances, times, codes, temple and festival facts).
- Per-page Open Graph images for WhatsApp link previews.
- Quality gate: lint, typecheck, 56 tests, build; smoke script for deployments.
