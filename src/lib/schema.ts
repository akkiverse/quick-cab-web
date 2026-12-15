import { cities } from "@/data/cities";
import { siteConfig } from "@/data/siteConfig";
import type { Route, Tour } from "@/data/types";
import { absoluteUrl } from "./links";

// JSON-LD builders (Phase 2 spec §8). Built now, switched on in live mode.
// NEVER add AggregateRating or Review here: tests fail if they appear anywhere.

type Json = Record<string, unknown>;

const businessId = () => `${siteConfig.siteUrl}/#business`;

export function localBusinessSchema(): Json {
  const s: Json = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": businessId(),
    name: siteConfig.brandName,
    url: absoluteUrl("/"),
    areaServed: cities.filter((c) => c.isBase).map((c) => ({ "@type": "City", name: c.name })),
    priceRange: "₹₹",
  };
  if (siteConfig.phoneE164) s.telephone = siteConfig.phoneE164;
  if (siteConfig.address.showPublicly) {
    s.address = {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    };
  } else {
    s.address = {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      addressCountry: siteConfig.address.country,
    };
  }
  if (siteConfig.geo) s.geo = { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng };
  if (siteConfig.operations.dispatch24x7) s.openingHours = "Mo-Su 00:00-23:59";
  const sameAs = [siteConfig.googleBusinessProfileUrl, ...Object.values(siteConfig.social ?? {})].filter(Boolean);
  if (sameAs.length) s.sameAs = sameAs;
  return s;
}

export function taxiServiceSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": `${siteConfig.siteUrl}/#taxi-service`,
    name: `${siteConfig.brandName} cab service`,
    provider: { "@id": businessId() },
    areaServed: cities.filter((c) => c.isBase).map((c) => c.name),
  };
}

export function routeServiceSchema(route: Route): Json {
  const s: Json = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: `${route.from} to ${route.to} cab`,
    url: absoluteUrl(`/routes/${route.slug}`),
    areaServed: [route.from, route.to],
    provider: { "@id": businessId() },
  };
  // Offers only when a real (owner-supplied) fare exists, i.e. never in prototype mode.
  if (siteConfig.mode === "live" && route.fareFrom?.sedan) {
    s.offers = { "@type": "Offer", priceCurrency: "INR", price: route.fareFrom.sedan };
  }
  return s;
}

export function tourServiceSchema(tour: Tour): Json {
  const s: Json = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Chauffeur-driven tour",
    name: tour.name,
    url: absoluteUrl(`/tours/${tour.slug}`),
    provider: { "@id": businessId() },
  };
  if (siteConfig.mode === "live" && tour.fareFrom?.sedan) {
    s.offers = { "@type": "Offer", priceCurrency: "INR", price: tour.fareFrom.sedan };
  }
  return s;
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Business and service schema render only in live mode (§11 of the Phase 1 spec). */
export function businessSchemasForPage(kind: "home" | "city" | "route" | "tour", entity?: Route | Tour): Json[] {
  if (siteConfig.mode !== "live") return [];
  if (kind === "home" || kind === "city") return [localBusinessSchema(), taxiServiceSchema()];
  if (kind === "route" && entity) return [routeServiceSchema(entity as Route)];
  if (kind === "tour" && entity) return [tourServiceSchema(entity as Tour)];
  return [];
}

export function serializeJsonLd(data: Json): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
