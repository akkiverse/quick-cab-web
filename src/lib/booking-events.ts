import type { TripType } from "@/data/types";

// Lightweight client-side events so "Book this" buttons, the sticky bar and the
// floating button can talk to whichever booking widget is on the page.

export interface BookingPrefill {
  tripType?: TripType;
  pickup?: string;
  drop?: string;
  tour?: string; // tour slug
  car?: string; // vehicle id
}

export const PREFILL_EVENT = "qcs:prefill";
export const OPEN_SHEET_EVENT = "qcs:open-booking";

export function pageWidget(): HTMLElement | null {
  return document.getElementById("book");
}

/** Scroll to the on-page widget (prefilling it), or open the booking sheet. */
export function openBooking(prefill?: BookingPrefill) {
  const widget = pageWidget();
  if (widget) {
    if (prefill) window.dispatchEvent(new CustomEvent<BookingPrefill>(PREFILL_EVENT, { detail: prefill }));
    widget.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => widget.querySelector<HTMLElement>("[data-first-field]")?.focus({ preventScroll: true }), 450);
    return;
  }
  window.dispatchEvent(new CustomEvent<BookingPrefill>(OPEN_SHEET_EVENT, { detail: prefill ?? {} }));
}

export function prefillFromSearch(search: string): BookingPrefill {
  const p = new URLSearchParams(search);
  const out: BookingPrefill = {};
  const trip = p.get("trip");
  if (trip === "transfer" || trip === "local" || trip === "outstation") out.tripType = trip;
  const pickup = p.get("pickup");
  if (pickup) out.pickup = pickup.slice(0, 120);
  const drop = p.get("drop");
  if (drop) out.drop = drop.slice(0, 120);
  const tour = p.get("tour");
  if (tour) out.tour = tour.slice(0, 80);
  const car = p.get("car");
  if (car) out.car = car.slice(0, 40);
  return out;
}
