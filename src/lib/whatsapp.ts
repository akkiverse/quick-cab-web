import { tripTypeLabels } from "@/data/bookingOptions";
import { siteConfig } from "@/data/siteConfig";
import type { TripType } from "@/data/types";

// Pure, unit-tested helpers for the WhatsApp handoff.
// buildBookingMessage() is exactly what Phase 2 will send to the dispatch team.

export interface BookingInput {
  reference: string;
  tripType: TripType;
  pickup: string;
  pickupLandmark?: string;
  drop?: string;
  tour?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (24h)
  flightOrTrain?: string;
  car?: string;
  passengers: number;
  bags?: number | null;
  returnTrip?: boolean;
  returnDate?: string;
  guide?: boolean; // undefined = guide option not offered
  name?: string;
  notes?: string;
  pageUrl?: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-15" → "Tue 15 Dec 2026". Timezone-independent. */
export function formatTripDate(date: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) return date;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const weekday = WEEKDAYS[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()];
  return `${weekday} ${d} ${MONTHS[mo - 1]} ${y}`;
}

/** "14:30" → "2:30 PM" */
export function formatTripTime(time: string): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time);
  if (!m) return time;
  const h = Number(m[1]);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m[2]} ${suffix}`;
}

export function formatTripDateTime(date: string, time: string): string {
  return `${formatTripDate(date)}, ${formatTripTime(time)}`;
}

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I to avoid confusion

/** Booking reference like QC-1215-K7P2 (month+day of creation, 4 random characters). */
export function makeBookingRef(now: Date = new Date(), random: () => number = Math.random): string {
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += REF_ALPHABET[Math.floor(random() * REF_ALPHABET.length) % REF_ALPHABET.length];
  }
  return `QC-${mm}${dd}-${code}`;
}

export const BOOKING_REF_PATTERN = /^QC-\d{4}-[A-HJ-NP-Z2-9]{4}$/;

// Remove control characters (keep newlines and tabs) and trim.
function clean(value: string | undefined | null): string {
  if (!value) return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export function buildBookingMessage(
  input: BookingInput,
  opts: { brandName?: string } = {},
): string {
  const brand = opts.brandName ?? siteConfig.brandName;
  const lines: string[] = [];
  const add = (label: string, value: string | undefined | null) => {
    const v = clean(value);
    if (v) lines.push(`${label}: ${v}`);
  };

  lines.push(`Booking request – ${brand}`);
  add("Ref", input.reference);
  add("Trip", tripTypeLabels[input.tripType]);
  add("Pickup", input.pickup);
  add("Landmark", input.pickupLandmark);
  add("Flight/Train", input.flightOrTrain);
  if (input.tripType === "local") {
    add("Tour", input.tour);
    add("Drop", input.drop);
  } else {
    add("Drop", input.drop);
    add("Tour", input.tour);
  }
  if (input.date && input.time) add("Date & time", formatTripDateTime(input.date, input.time));
  else add("Date", input.date ? formatTripDate(input.date) : "");
  if (input.returnTrip) add("Return", input.returnDate ? formatTripDate(input.returnDate) : "Yes, same day");
  add("Car", input.car);
  const pax = `Passengers: ${input.passengers}`;
  lines.push(input.bags != null && input.bags > 0 ? `${pax} · Bags: ${input.bags}` : pax);
  if (input.guide !== undefined) lines.push(`Local guide: ${input.guide ? "Yes" : "No"}`);
  add("Name", input.name);
  add("Notes", input.notes);
  add("Page", input.pageUrl);
  return lines.join("\n");
}

/** Digits only, 10–15 long, with country code. */
export function isValidWhatsappNumber(n: string | null | undefined): n is string {
  return typeof n === "string" && /^\d{10,15}$/.test(n) && !isPlaceholderNumber(n);
}

/** Catches obvious placeholders: letters like XXXX, one repeated digit, or a straight run of digits. */
export function isPlaceholderNumber(n: string): boolean {
  if (/x/i.test(n)) return true;
  const digits = n.replace(/\D/g, "");
  const local = digits.startsWith("91") ? digits.slice(2) : digits;
  if (/^(\d)\1+$/.test(local)) return true;
  const steps = [...local].slice(1).map((d, i) => (Number(d) - Number(local[i]) + 10) % 10);
  if (steps.length >= 8 && (steps.every((s) => s === 1) || steps.every((s) => s === 9))) return true;
  return false;
}

export function buildWhatsappUrl(number: string, message: string): string {
  if (!isValidWhatsappNumber(number)) {
    throw new Error("WhatsApp number must be digits only with country code, and not a placeholder.");
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildPartnerMessage(
  interestLabel: string,
  fields: string[],
  opts: { brandName?: string; pageUrl?: string } = {},
): string {
  const brand = opts.brandName ?? siteConfig.brandName;
  const lines = [`Partner interest – ${brand}`, `I am interested as: ${clean(interestLabel)}`, ...fields.map(clean)];
  if (opts.pageUrl) lines.push(`Page: ${clean(opts.pageUrl)}`);
  return lines.join("\n");
}

export function buildDirectChatMessage(pageUrl?: string, opts: { brandName?: string } = {}): string {
  const brand = opts.brandName ?? siteConfig.brandName;
  const lines = [`Namaste ${brand}, I would like to ask about a cab.`];
  if (pageUrl) lines.push(`Page: ${clean(pageUrl)}`);
  return lines.join("\n");
}

/**
 * The number booking buttons should open, or null when none is configured.
 * Prototype: the owner's own demo number. Live: the business number.
 */
export function activeWhatsappNumber(): string | null {
  const n = siteConfig.mode === "prototype" ? siteConfig.demoWhatsappNumber : siteConfig.whatsappNumber;
  return isValidWhatsappNumber(n) ? n : null;
}

export function activePhone(): string | null {
  const n = siteConfig.mode === "prototype" ? siteConfig.demoPhone : siteConfig.phoneE164;
  return n && /^\+\d{10,15}$/.test(n) && !isPlaceholderNumber(n) ? n : null;
}
