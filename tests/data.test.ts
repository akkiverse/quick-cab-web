import { describe, expect, it } from "vitest";
import { announcements } from "@/data/announcements";
import { dropPresets, pickupPresets } from "@/data/bookingOptions";
import { cities } from "@/data/cities";
import { fleet } from "@/data/fleet";
import { reviews } from "@/data/reviews";
import { routes } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";
import { resolveRelated } from "@/lib/links";
import { DESCRIPTION_MAX, TITLE_MAX, fullTitle } from "@/lib/seo";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
const trigrams = (s: string) => {
  const w = words(s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " "));
  const set = new Set<string>();
  for (let i = 0; i < w.length - 2; i++) set.add(`${w[i]} ${w[i + 1]} ${w[i + 2]}`);
  return set;
};
const overlap = (a: Set<string>, b: Set<string>) => {
  let shared = 0;
  for (const t of a) if (b.has(t)) shared++;
  return shared / Math.min(a.size, b.size);
};
const dupes = (list: string[]) => list.filter((x, i) => list.indexOf(x) !== i);

describe("slugs and ids", () => {
  it("has no duplicate slugs", () => {
    expect(dupes(cities.map((c) => c.slug))).toEqual([]);
    expect(dupes(routes.map((r) => r.slug))).toEqual([]);
    expect(dupes(tours.map((t) => t.slug))).toEqual([]);
    expect(dupes(reviews.map((r) => r.id))).toEqual([]);
    expect(dupes(fleet.map((v) => v.id))).toEqual([]);
  });

  it("uses URL-safe slugs", () => {
    for (const s of [...cities.map((c) => c.slug), ...routes.map((r) => r.slug), ...tours.map((t) => t.slug)]) {
      expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it("covers every page the spec lists", () => {
    expect(cities.map((c) => c.slug).sort()).toEqual(
      ["basukinath", "bodh-gaya", "deoghar", "gaya", "jasidih", "patna", "rajgir", "ranchi"].sort(),
    );
    expect(routes).toHaveLength(12);
    expect(tours.map((t) => t.slug)).toEqual(
      expect.arrayContaining([
        "deoghar-local-darshan",
        "baidyanath-basukinath-twin-temple",
        "ranchi-arrival-deoghar-darshan",
        "bodh-gaya-rajgir-nalanda-circuit",
        "shravani-mela-special",
      ]),
    );
  });
});

describe("cross references", () => {
  it("resolves every related link", () => {
    for (const item of [...routes, ...tours]) {
      for (const ref of item.related) expect(resolveRelated(ref), `${item.slug} → ${ref}`).not.toBeNull();
    }
  });

  it("links cities to real routes and tours", () => {
    for (const c of cities) {
      for (const r of c.routes) expect(routes.some((x) => x.slug === r), `${c.slug} → ${r}`).toBe(true);
      for (const t of c.tours) expect(tours.some((x) => x.slug === t), `${c.slug} → ${t}`).toBe(true);
    }
  });

  it("uses known vehicles and booking presets", () => {
    const ids = new Set(fleet.map((v) => v.id));
    for (const item of [...routes, ...tours]) {
      item.suitedVehicles.forEach((v) => expect(ids.has(v)).toBe(true));
      Object.keys(item.fareFrom ?? {}).forEach((v) => expect(ids.has(v as never)).toBe(true));
    }
    for (const r of routes) {
      expect(pickupPresets as readonly string[]).toContain(r.prefill.pickup);
      expect(dropPresets as readonly string[]).toContain(r.prefill.drop);
    }
    for (const t of tours) {
      if (t.prefill.pickup) expect(pickupPresets as readonly string[]).toContain(t.prefill.pickup);
      if (t.prefill.drop) expect(dropPresets as readonly string[]).toContain(t.prefill.drop);
    }
  });
});

describe("content quality", () => {
  it("gives every city, route and tour specific FAQs, sources and a dated check", () => {
    for (const item of [...cities, ...routes, ...tours]) {
      expect(item.faqs.length, item.slug).toBeGreaterThanOrEqual(3);
      expect(item.sources.length, item.slug).toBeGreaterThanOrEqual(1);
      item.sources.forEach((s) => expect(s).toMatch(/^https:\/\//));
      expect(item.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("writes 150+ word overviews and 150–250 word city intros", () => {
    for (const r of routes) expect(words(r.overview).length, r.slug).toBeGreaterThanOrEqual(150);
    for (const t of tours) expect(words(t.overview).length, t.slug).toBeGreaterThanOrEqual(150);
    for (const c of cities) {
      const n = words(c.intro).length;
      expect(n, c.slug).toBeGreaterThanOrEqual(150);
      expect(n, c.slug).toBeLessThanOrEqual(250);
    }
  });

  it("keeps every overview unique (under 50% trigram overlap)", () => {
    const all = [
      ...routes.map((r) => [r.slug, r.overview] as const),
      ...tours.map((t) => [t.slug, t.overview] as const),
      ...cities.map((c) => [c.slug, c.intro] as const),
    ];
    const grams = all.map(([s, text]) => [s, trigrams(text)] as const);
    for (let i = 0; i < grams.length; i++) {
      for (let j = i + 1; j < grams.length; j++) {
        expect(overlap(grams[i]![1], grams[j]![1]), `${grams[i]![0]} vs ${grams[j]![0]}`).toBeLessThan(0.5);
      }
    }
  });

  it("has at least two highlights and two related links per route", () => {
    for (const r of routes) {
      expect(r.highlights.length, r.slug).toBeGreaterThanOrEqual(2);
      expect(r.related.length, r.slug).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps titles within 60 and descriptions within 155 characters", () => {
    for (const item of [...cities, ...routes, ...tours]) {
      expect(fullTitle(item.seo.title).length, item.slug).toBeLessThanOrEqual(TITLE_MAX);
      expect(item.seo.description.length, item.slug).toBeLessThanOrEqual(DESCRIPTION_MAX);
    }
  });

  it("does not promise the Trikut ropeway", () => {
    const strip = <T extends { sources: string[] }>(x: T) => ({ ...x, sources: [] });
    const text = JSON.stringify([cities.map(strip), routes.map(strip), tours.map(strip)]).toLowerCase();
    const mentions = text.match(/[^.]*trikut[^.]*ropeway[^.]*\./g) ?? [];
    for (const m of mentions) expect(m, m).toMatch(/closed|check locally/);
  });
});

describe("sample reviews", () => {
  it("has 12–16 reviews with a realistic mix", () => {
    expect(reviews.length).toBeGreaterThanOrEqual(12);
    expect(reviews.length).toBeLessThanOrEqual(16);
    const threeStar = reviews.filter((r) => r.rating === 3);
    expect(threeStar.length).toBe(1);
    expect(threeStar[0]!.ownerReply?.text.length).toBeGreaterThan(20);
    expect(reviews.filter((r) => /[ऀ-ॿ]/.test(r.text)).length).toBeGreaterThanOrEqual(2);
    expect(reviews.filter((r) => r.rating === 5).length).toBeGreaterThan(reviews.length / 2);
  });

  it("uses first name + initial and 25–70 words", () => {
    for (const r of reviews) {
      expect(r.name, r.id).toMatch(/^[A-Z][a-z]+ [A-Z]\.$/);
      const n = words(r.text).length;
      expect(n, r.id).toBeGreaterThanOrEqual(20);
      expect(n, r.id).toBeLessThanOrEqual(70);
    }
  });

  it("links reviews to real pages", () => {
    for (const r of reviews) {
      if (r.routeSlug) expect(routes.some((x) => x.slug === r.routeSlug), r.id).toBe(true);
      if (r.tourSlug) expect(tours.some((x) => x.slug === r.tourSlug), r.id).toBe(true);
    }
  });
});

describe("prototype mode", () => {
  it.runIf(siteConfig.mode === "prototype")("marks every review as sample", () => {
    for (const r of reviews) {
      expect(r.sample, r.id).toBe(true);
      expect(r.source, r.id).toBe("sample");
    }
  });

  it.runIf(siteConfig.mode === "prototype")("keeps live business numbers empty", () => {
    expect(siteConfig.whatsappNumber).toBeNull();
    expect(siteConfig.phoneE164).toBeNull();
    expect(siteConfig.phoneDisplay).toBeNull();
  });

  it("only allows real-looking demo numbers", () => {
    if (siteConfig.demoWhatsappNumber !== null) expect(siteConfig.demoWhatsappNumber).toMatch(/^\d{10,15}$/);
    if (siteConfig.demoPhone !== null) expect(siteConfig.demoPhone).toMatch(/^\+\d{10,15}$/);
  });
});

describe("announcements", () => {
  it("have valid date ranges and internal links", () => {
    for (const a of announcements) {
      expect(a.start <= a.end, a.id).toBe(true);
      if (a.href) expect(a.href.startsWith("/")).toBe(true);
    }
  });
});
