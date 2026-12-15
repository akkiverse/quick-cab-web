import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildRobots } from "@/app/robots";
import { siteConfig } from "@/data/siteConfig";
import { allPagePaths } from "@/lib/links";
import { robotsFor } from "@/lib/seo";
import { sitemapForMode } from "@/lib/sitemap";
import { read, walk } from "./helpers";

describe("robots and sitemap", () => {
  it("disallows everything in prototype mode, even on production", () => {
    const r = buildRobots("prototype", "production");
    expect(r.rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    expect(r.sitemap).toBeUndefined();
  });

  it("disallows previews in live mode and allows production", () => {
    expect(buildRobots("live", "preview").rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    expect(buildRobots("live", "production").rules).toEqual([{ userAgent: "*", allow: "/" }]);
  });

  it.runIf(siteConfig.mode === "prototype")("serves noindex, nofollow for every page", () => {
    expect(robotsFor(true)).toMatchObject({ index: false, follow: false });
    expect(robotsFor(false)).toMatchObject({ index: false, follow: false });
  });

  it("keeps the sitemap empty in prototype mode", () => {
    expect(sitemapForMode("prototype")).toEqual([]);
    expect(sitemapForMode("live").length).toBeGreaterThan(5);
  });
});

// ── Checks on the built HTML (run after `npm run build`) ────────────────────
const APP = ".next/server/app";
const hasBuild = existsSync(join(APP, "index.html"));
const requireBuild = process.env.REQUIRE_BUILD_OUTPUT === "1";

describe("built pages", () => {
  it("exist (set REQUIRE_BUILD_OUTPUT=1 to require a build)", () => {
    if (requireBuild) expect(hasBuild, "Run `npm run build` before the rendered-page tests").toBe(true);
  });

  const htmlFiles = hasBuild ? walk(APP, [".html"]).filter((f) => !f.endsWith("_global-error.html")) : [];
  const pathOf = (f: string) => {
    const rel = f.slice(APP.length).replace(/\\/g, "/").replace(/\.html$/, "");
    return rel === "/index" ? "/" : rel;
  };
  const built = new Set(htmlFiles.map(pathOf));

  it.runIf(hasBuild)("pre-renders every page", () => {
    for (const p of allPagePaths()) expect(built.has(p), p).toBe(true);
  });

  it.runIf(hasBuild && siteConfig.mode === "prototype")("shows the banner and noindex on every page", () => {
    for (const f of htmlFiles) {
      const html = read(f);
      expect(html, f).toContain("data-prototype-banner");
      expect(html, f).toContain("Prototype preview · sample content · not taking bookings yet");
      expect(html, f).toMatch(/<meta name="robots" content="noindex, nofollow"\/>/);
    }
  });

  it.runIf(hasBuild)("has an Open Graph image and one H1 on every page", () => {
    for (const f of htmlFiles.filter((x) => !x.endsWith("_not-found.html"))) {
      const html = read(f);
      expect(html, f).toMatch(/<meta property="og:image" content="https?:\/\/[^"]+opengraph-image/);
      expect((html.match(/<h1[\s>]/g) ?? []).length, f).toBe(1);
    }
  });

  it.runIf(hasBuild)("never outputs AggregateRating or Review schema", () => {
    for (const f of htmlFiles) {
      const html = read(f);
      expect(html, f).not.toContain("AggregateRating");
      expect(html, f).not.toMatch(/"@type":"Review"/);
    }
  });

  it.runIf(hasBuild && siteConfig.mode === "prototype")("tags every review card as Sample", () => {
    for (const f of htmlFiles) {
      const html = read(f);
      const cards = html.split("data-review=").slice(1);
      for (const c of cards) expect(c.split("</article>")[0], f).toContain(">Sample<");
    }
  });

  it.runIf(hasBuild)("links only to pages that exist", () => {
    const bad: string[] = [];
    for (const f of htmlFiles) {
      for (const m of read(f).matchAll(/<a[^>]+href="(\/[^"#?]*)[^"]*"/g)) {
        const p = m[1]!.replace(/\/$/, "") || "/";
        if (!built.has(p)) bad.push(`${pathOf(f)} → ${m[1]}`);
      }
    }
    expect([...new Set(bad)]).toEqual([]);
  });

  it.runIf(hasBuild && siteConfig.mode === "prototype")("serves robots.txt that disallows everything", () => {
    const body = read(join(APP, "robots.txt.body"));
    expect(body).toMatch(/User-Agent: \*\s+Disallow: \//);
  });
});
