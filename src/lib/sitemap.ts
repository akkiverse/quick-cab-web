import type { MetadataRoute } from "next";
import { cities } from "@/data/cities";
import { routes } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";
import { absoluteUrl, cityHref, routeHref, tourHref } from "./links";

const INDEXABLE_STATIC = ["/", "/routes", "/tours", "/fleet", "/reviews", "/about", "/booking-policy", "/partner-with-us", "/contact"];

/** Indexable pages only (Phase 2 spec §8). Pages failing the checklist stay out. */
export function buildSitemapEntries(): MetadataRoute.Sitemap {
  const updated = "2026-12-15";
  return [
    ...INDEXABLE_STATIC.map((p) => ({ url: absoluteUrl(p), lastModified: updated })),
    ...cities.filter((c) => c.isBase && c.indexable).map((c) => ({ url: absoluteUrl(cityHref(c.slug)), lastModified: c.updatedAt })),
    ...routes.filter((r) => r.indexable).map((r) => ({ url: absoluteUrl(routeHref(r.slug)), lastModified: r.updatedAt })),
    ...tours.filter((t) => t.indexable).map((t) => ({ url: absoluteUrl(tourHref(t.slug)), lastModified: t.updatedAt })),
  ];
}

/** In prototype mode the sitemap is empty: nothing should be indexed. */
export function sitemapForMode(mode = siteConfig.mode): MetadataRoute.Sitemap {
  return mode === "live" ? buildSitemapEntries() : [];
}
