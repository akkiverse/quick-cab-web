import { cities, getCity } from "@/data/cities";
import { getRoute, routes } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { getTour, tours } from "@/data/tours";

// Single source of truth for internal URLs. Tests check every internal link
// against allPagePaths(), so a typo in a slug fails the build.

export const cityHref = (slug: string) => `/cabs/${slug}`;
export const routeHref = (slug: string) => `/routes/${slug}`;
export const tourHref = (slug: string) => `/tours/${slug}`;

export interface StaticPage {
  path: string;
  title: string;
}

export const staticPages: StaticPage[] = [
  { path: "/", title: "Home" },
  { path: "/cabs", title: "Locations" },
  { path: "/routes", title: "Routes" },
  { path: "/tours", title: "Tours" },
  { path: "/fleet", title: "Fleet" },
  { path: "/reviews", title: "Reviews" },
  { path: "/about", title: "About" },
  { path: "/booking-policy", title: "Booking policy" },
  { path: "/partner-with-us", title: "Partner with us" },
  ...(siteConfig.mode === "prototype" ? [{ path: "/about-this-prototype", title: "About this prototype" }] : []),
  { path: "/contact", title: "Contact" },
  { path: "/privacy", title: "Privacy" },
];

export function allPagePaths(): string[] {
  return [
    ...staticPages.map((p) => p.path),
    ...cities.map((c) => cityHref(c.slug)),
    ...routes.map((r) => routeHref(r.slug)),
    ...tours.map((t) => tourHref(t.slug)),
  ];
}

export interface ResolvedLink {
  href: string;
  title: string;
  kind: "route" | "tour" | "city";
  detail: string;
}

/** Resolve a related reference like "routes/deoghar-to-patna". Returns null if unknown. */
export function resolveRelated(ref: string): ResolvedLink | null {
  const [kind, slug] = ref.split("/");
  if (!slug) return null;
  if (kind === "routes") {
    const r = getRoute(slug);
    return r ? { href: routeHref(slug), title: `${r.from} to ${r.to}`, kind: "route", detail: [r.distanceText, r.durationText].filter(Boolean).join(" · ") } : null;
  }
  if (kind === "tours") {
    const t = getTour(slug);
    return t ? { href: tourHref(slug), title: t.name, kind: "tour", detail: t.duration } : null;
  }
  if (kind === "cabs") {
    const c = getCity(slug);
    return c ? { href: cityHref(slug), title: `Cabs in ${c.name}`, kind: "city", detail: c.tagline } : null;
  }
  return null;
}

export function absoluteUrl(path: string): string {
  return `${siteConfig.siteUrl}${path === "/" ? "" : path}`;
}
