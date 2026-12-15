# Decisions

Short record of technical and content decisions. Newest at the bottom.

1. **Fully static Next.js 16 site.** Every page is pre-rendered with `generateStaticParams`;
   `dynamicParams = false` makes unknown slugs 404. Cache Components (on by default in the
   Next 16.5 scaffold) is switched off because nothing here is dynamic, and it removes
   `dynamicParams`. (15 Dec 2026)
2. **Self-hosted fonts via `@fontsource`** (Tiro Devanagari Hindi for headings, Mukta for
   text). Both cover Hindi, so bilingual labels render properly, and the build does not
   depend on fetching Google Fonts. OG images use the same fonts from `src/assets/fonts`.
3. **No made-up phone numbers.** `demoWhatsappNumber` and `demoPhone` are `null` until the
   owner provides their own. Booking then shows a preview plus "Copy details"; Call shows
   "Calling opens at launch". Placeholder-looking numbers are rejected by code and tests.
4. **Sample fares** sit above budget aggregators (CabBazar Deoghar ₹9–13.5/km; MakeMyTrip
   extra-km ₹15–20/km) because the positioning is premium. Sedan ₹13/km, MPV ₹16, SUV ₹20,
   Tempo Traveller ₹27; transfers from ₹600–2,000. All labelled "Sample fares".
5. **Distances as ranges with sources.** Where sources disagree (e.g. Deoghar Airport is
   6.6 km to the temple on an OpenStreetMap route, 8.5 km to the city centre on booking
   sites, ~12 km per the district website), pages say so and give a practical range.
6. **Trikut ropeway is never promised.** It has been closed since the April 2022 accident;
   pages say "check locally". A data test enforces this wording.
7. **Shravani Mela 2027** is shown as "expected about 19 July – 17 August" (Sawan by the
   Purnimanta calendar) and always "check before you travel"; the district announces dates.
8. **All 8 city pages exist in the prototype** to show the network vision, with a "Planned
   coverage" note on non-base cities. `indexable` is pre-set for Phase 2: only Deoghar
   (city), the 8 launch routes and 4 non-seasonal tours. Phase 2 will redirect or noindex
   the other city pages (choice to be recorded here then).
9. **Structured data:** breadcrumbs always; `LocalBusiness`/`TaxiService`/`Service` only in
   live mode; never `AggregateRating` or `Review`. Offers only with real fares.
10. **Belt-and-braces noindex:** robots meta on every page, `X-Robots-Tag` header on every
    response (including images), `robots.txt` disallow, empty sitemap in prototype mode.
11. **FAQ accordion uses native `<details>`** — accessible, no client JavaScript.
12. **Booking widget hydration:** renders the same fields on server and client, then
    remounts after hydration with client-only state (`?query` prefill, default time = next
    full hour + 2 h, and the saved form). Lint-clean with React 19 rules.
    **Saved form comes back only after Back/Forward** (owner request, 15 Dec 2026). Clicking
    any link, including Home or the logo, starts a fresh form; clicking a link to the page
    already on screen resets it in place.
13. **Dated announcement bar** renders the build-day campaign on the server, then re-checks
    today's date (India time) in the browser, so campaigns start and end on their dates
    without a redeploy. The Shravani 2027 banner starts 20 May 2027.
14. **Quality gate order:** `npm run check` builds before testing so the rendered-HTML tests
    (banner, noindex, OG image, links, no review schema, Sample tags) run on real output.
15. **Partner page shows no commission numbers.** Payout terms will be agreed in writing;
    publishing invented percentages would mislead the people the owner wants to recruit.
16. **Founder's note is a labelled draft** with no invented personal facts.
17. **AIIMS Deoghar** is a drop option and FAQ mention only; a dedicated page waits for the
    owner to confirm real demand (Phase 2 spec §2 item 11).
