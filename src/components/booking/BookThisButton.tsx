"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { openBooking, type BookingPrefill } from "@/lib/booking-events";

/**
 * "Book this" button. If the target page is the current page and it has a widget,
 * prefill it in place; otherwise go to the target page with ?query prefill.
 */
export function BookThisButton({
  prefill,
  href,
  className = "btn btn-saffron",
  children,
}: {
  prefill: BookingPrefill;
  href?: string; // page that has the right widget; defaults to the current page
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const samePage = !href || href === window.location.pathname;
        if (samePage) {
          openBooking(prefill);
          return;
        }
        const qs = new URLSearchParams();
        if (prefill.tripType) qs.set("trip", prefill.tripType);
        if (prefill.pickup) qs.set("pickup", prefill.pickup);
        if (prefill.drop) qs.set("drop", prefill.drop);
        if (prefill.tour) qs.set("tour", prefill.tour);
        if (prefill.car) qs.set("car", prefill.car);
        router.push(`${href}?${qs.toString()}#book`);
      }}
    >
      {children}
    </button>
  );
}
