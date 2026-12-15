import type { ServiceStandard, SiteConfig } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// THE ONE FILE TO EDIT for the business name, contact numbers and mode.
//
// Phase 1 (now): mode "prototype". Sample content is shown with labels,
// search engines are blocked and nothing is booked for real.
// Phase 2: set mode to "live" only after the owner says "Start Phase 2".
// ─────────────────────────────────────────────────────────────────────────────

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return `https://${vercelProd}`;
  return "https://quick-cab-web.vercel.app";
}

export const siteConfig: SiteConfig = {
  mode: "prototype",
  brandName: "Quick Cab Service", // working name; rename here and in the Wordmark only
  tagline: "Safe, chauffeur-driven cabs in Deoghar and beyond",

  // The owner's OWN numbers for demos. Leave null until the owner provides them.
  // Digits only with country code, e.g. "919812345678"
  demoWhatsappNumber: null,
  // E.164, e.g. "+919812345678"
  demoPhone: null,

  siteUrl: resolveSiteUrl(),

  // Live business numbers (Phase 2 only). Must stay null in the prototype.
  whatsappNumber: null,
  phoneE164: null,
  phoneDisplay: null,
  email: null,

  address: {
    city: "Deoghar",
    state: "Jharkhand",
    country: "IN",
    showPublicly: false,
  },
  geo: { lat: 24.48, lng: 86.7 },
  hours: "Planned: bookings answered 24 hours a day",
  googleBusinessProfileUrl: null,
  googleReviewUrl: null,
  searchConsoleVerification: null,
  bingVerification: null,

  // Truth flags. All false until the owner confirms each one at "Start Phase 2".
  operations: {
    uniformedDrivers: false,
    policeVerifiedDrivers: false,
    driverDetailsBeforePickup: false,
    liveLocationSharing: false,
    dispatch24x7: false,
    backupVehicle: false,
    guideService: false,
    guideCertified: false,
    guideLanguages: [],
    acVehiclesOnly: false,
    interstatePermit: false,
  },

  farePolicy: {
    includes: [
      "Clean AC car with a professional driver",
      "Fuel and the driver's charges for the quoted trip",
      "Meet-and-greet with a name card at the airport or station",
      "Free waiting of 45 minutes after a flight lands or a train arrives",
    ],
    excludes: [
      "Tolls and parking",
      "Interstate permit or entry tax when crossing into Bihar or West Bengal",
      "Driver allowance and night charges on outstation trips (shown separately)",
      "Temple entry, guide, puja and special darshan fees",
    ],
    nightChargeNote:
      "Driving between 10 PM and 6 AM adds a fixed night charge per night (shown on the fleet page).",
    waitingNote:
      "Local trips include the waiting time shown in the package. Extra waiting is charged per hour after the first 45 minutes.",
    cancellationNote:
      "Free cancellation up to 6 hours before pickup. Later cancellations may be charged a small fee to cover the driver's time.",
  },
};

// Planned service standards. In prototype mode every item shows with a
// "Planned standard" label. In live mode each item renders only when its
// matching flag in siteConfig.operations is true.
export const serviceStandards: ServiceStandard[] = [
  {
    id: "driverDetailsBeforePickup",
    title: "Driver details before pickup",
    titleHi: "पिकअप से पहले ड्राइवर की जानकारी",
    how: "Driver name, photo and car number arrive on WhatsApp before your pickup time.",
  },
  {
    id: "liveLocationSharing",
    title: "Live trip sharing",
    titleHi: "लाइव लोकेशन",
    how: "Your driver shares WhatsApp live location with you or your family when the trip starts.",
  },
  {
    id: "policeVerifiedDrivers",
    title: "Verified chauffeurs",
    titleHi: "सत्यापित ड्राइवर",
    how: "Every driver's licence and police verification certificate is checked and kept on file.",
  },
  {
    id: "uniformedDrivers",
    title: "Uniformed, courteous drivers",
    titleHi: "वर्दी में शिष्ट ड्राइवर",
    how: "Clean uniform, name badge, and help with bags and with elderly passengers at drop points.",
  },
  {
    id: "dispatch24x7",
    title: "24/7 support",
    titleHi: "24 घंटे सहायता",
    how: "A dispatch phone answered round the clock for early flights, late trains and changes.",
  },
  {
    id: "backupVehicle",
    title: "Backup car",
    titleHi: "बैकअप गाड़ी",
    how: "If a car has a problem on the way, a replacement is sent from the nearest base.",
  },
  {
    id: "guideCertified",
    title: "Certified local guides",
    titleHi: "प्रमाणित स्थानीय गाइड",
    how: "Optional guide for darshan and heritage stops, booked with the cab in one message.",
  },
];
