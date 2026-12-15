"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { OPEN_SHEET_EVENT, type BookingPrefill } from "@/lib/booking-events";
import { BookingWidget } from "./BookingWidget";

// Global booking sheet for pages without an on-page widget (fleet, reviews, about…).
export function BookingSheet() {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setPrefill((e as CustomEvent<BookingPrefill>).detail ?? {});
      setVersion((v) => v + 1);
      setOpen(true);
    };
    window.addEventListener(OPEN_SHEET_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SHEET_EVENT, onOpen);
  }, []);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} title="Book a ride" variant="sheet">
      {open ? <BookingWidget key={version} defaults={prefill} variant="plain" anchor={false} heading="Trip details" /> : null}
    </Dialog>
  );
}
