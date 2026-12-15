"use client";

import { MessageCircle } from "lucide-react";
import { CallButton } from "@/components/booking/CallButton";
import { openBooking } from "@/lib/booking-events";

// Mobile only: sticky bottom bar. Replaces the floating WhatsApp button on small screens.
export function StickyMobileBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 px-3 pt-2 shadow-[0_-8px_24px_-12px_rgb(15_23_42/0.25)] md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      data-sticky-bar
    >
      <div className="mx-auto grid max-w-md grid-cols-[1.6fr_1fr] gap-2">
        <button type="button" className="btn btn-wa w-full" onClick={() => openBooking()}>
          <MessageCircle size={18} aria-hidden="true" />
          Book on WhatsApp
        </button>
        <CallButton className="btn btn-outline w-full" label="Call" popoverAlign="right" popoverSide="top" />
      </div>
    </div>
  );
}
