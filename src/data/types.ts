// Shared data model for both phases.
// Based on "03 Phase 2 Live Site Spec" §4 plus the Phase 1 additions in "02 Phase 1 Prototype Spec" §2.
// Every business fact (name, contact, fares, fleet, reviews, promises) lives in src/data/ only.

export type VehicleId = "sedan" | "mpv" | "suv-premium" | "tempo-traveller";

export type SiteMode = "prototype" | "live";

export interface SiteConfig {
  mode: SiteMode; // Phase 1 = "prototype", Phase 2 = "live"
  brandName: string; // exactly as on GBP and signage; the only place the name lives
  tagline: string;
  demoWhatsappNumber: string | null; // prototype only: owner's own number, digits with country code
  demoPhone: string | null; // prototype only: owner's own number, E.164
  siteUrl: string; // from NEXT_PUBLIC_SITE_URL; falls back to the Vercel production URL
  whatsappNumber: string | null; // live: digits only, with country code, e.g. "919XXXXXXXXX"
  phoneE164: string | null; // live: "+919XXXXXXXXX"
  phoneDisplay: string | null; // live: "+91 9XXXX XXXXX"
  email?: string | null;
  address: {
    street?: string;
    locality?: string;
    city: string;
    state: string;
    postalCode?: string;
    country: "IN";
    showPublicly: boolean;
  };
  geo?: { lat: number; lng: number };
  hours: string;
  googleBusinessProfileUrl?: string | null;
  googleReviewUrl?: string | null;
  searchConsoleVerification?: string | null;
  bingVerification?: string | null;
  social?: { instagram?: string; facebook?: string; youtube?: string };
  operations: {
    // Owner-controlled truth flags. Default false. In prototype mode the matching
    // promises are shown as "Planned standard"; in live mode only true flags render.
    uniformedDrivers: boolean;
    policeVerifiedDrivers: boolean;
    driverDetailsBeforePickup: boolean;
    liveLocationSharing: boolean;
    dispatch24x7: boolean;
    backupVehicle: boolean;
    guideService: boolean;
    guideCertified: boolean;
    guideLanguages: string[];
    acVehiclesOnly: boolean;
    interstatePermit: boolean;
  };
  farePolicy: {
    includes: string[];
    excludes: string[];
    nightChargeNote?: string;
    waitingNote?: string;
    cancellationNote?: string;
  };
}

export interface Hub {
  name: string;
  code?: string;
  type: "airport" | "railway" | "bus";
  distanceToCentreKm?: number | null;
  note?: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface City {
  slug: string;
  name: string;
  nameHi: string;
  state: string;
  isBase: boolean; // only base cities keep /cabs/[slug] in Phase 2
  indexable: boolean;
  tagline: string;
  hubs: Hub[];
  intro: string; // unique, 150–250 words
  landmarks: { name: string; note: string }[];
  localTips: string[];
  faqs: Faq[];
  routes: string[]; // route slugs that start or end here
  tours: string[]; // tour slugs
  sources: string[];
  updatedAt: string; // ISO date
  seo: { title: string; description: string };
}

export interface Route {
  slug: string;
  from: string;
  to: string;
  fromHubCode?: string; // DGH, JSME, IXR…
  toHubCode?: string;
  group: "transfer" | "outstation";
  type: "transfer" | "outstation";
  seasonal?: { label: string; note: string };
  distanceKm: number | null; // approximate, verified
  distanceText: string; // "≈ 7–9 km"
  durationText: string | null; // "≈ 5–6 hrs"
  via?: string;
  highlights: string[];
  roadNotes: string;
  fareFrom: Partial<Record<VehicleId, number>> | null; // sample in prototype; owner-supplied in live
  fareBasis: string; // what the fare covers, e.g. "One way, up to 8 km"
  suitedVehicles: VehicleId[];
  overview: string; // unique, 150–300 words
  faqs: Faq[];
  related: string[]; // "routes/<slug>", "tours/<slug>" or "cabs/<slug>"
  prefill: { tripType: TripType; pickup: string; drop: string };
  indexable: boolean;
  sources: string[];
  updatedAt: string;
  seo: { title: string; description: string };
}

export interface Vehicle {
  id: VehicleId;
  label: string;
  examples: string[];
  seats: number;
  bags: number;
  features: string[];
  bestFor: string[];
  available: boolean; // owner actually has this class
  transferFareFrom?: number | null;
  outstation?: {
    perKm: number;
    minKmPerDay: number;
    driverAllowancePerDay: number;
    nightCharge?: number;
  } | null;
}

export interface Tour {
  slug: string;
  name: string;
  nameHi?: string;
  category: "Pilgrim" | "Heritage" | "Seasonal" | "Local";
  duration: string;
  startsFrom: string[];
  itinerary: { title: string; detail: string }[];
  includes: string[];
  excludes: string[];
  guideAddOn: boolean;
  season?: { label: string; start?: string; end?: string };
  fareFrom: Partial<Record<VehicleId, number>> | null;
  fareBasis: string;
  suitedVehicles: VehicleId[];
  summary: string; // one line for cards
  prefill: { tripType: TripType; pickup?: string; drop?: string };
  overview: string;
  faqs: Faq[];
  related: string[];
  indexable: boolean;
  sources: string[];
  updatedAt: string;
  seo: { title: string; description: string };
}

export interface Review {
  id: string;
  name: string;
  city?: string;
  date: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  tripType?: string;
  routeSlug?: string;
  tourSlug?: string;
  source: "sample" | "google" | "whatsapp" | "other";
  sample: boolean; // prototype: must be true; live: must be false
  permission: boolean; // live: must be true (real review shared with permission)
  ownerReply?: { text: string; date: string };
}

export interface Announcement {
  id: string;
  text: string;
  href?: string;
  start: string; // ISO date, inclusive
  end: string; // ISO date, inclusive
}

export interface ServiceStandard {
  id: Exclude<keyof SiteConfig["operations"], "guideLanguages">;
  title: string;
  titleHi: string;
  how: string; // one line on how it works in practice
}

export type TripType = "transfer" | "local" | "outstation";
