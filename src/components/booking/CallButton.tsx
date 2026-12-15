"use client";

import { Phone } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { activePhone } from "@/lib/whatsapp";

// tel: link to the owner's demo phone when set; otherwise a small
// "Calling opens at launch" popover. Never points at an invented number.
export function CallButton({
  className = "btn btn-outline",
  label = "Call",
  iconSize = 18,
  popoverAlign = "right",
  popoverSide = "bottom",
}: {
  className?: string;
  label?: string;
  iconSize?: number;
  popoverAlign?: "left" | "right" | "center";
  popoverSide?: "top" | "bottom";
}) {
  const phone = activePhone();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const popId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof MouseEvent && ref.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    const t = window.setTimeout(() => setOpen(false), 4000);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (phone) {
    return (
      <a href={`tel:${phone}`} className={className}>
        <Phone size={iconSize} aria-hidden="true" />
        {label}
      </a>
    );
  }

  const align = popoverAlign === "right" ? "right-0" : popoverAlign === "left" ? "left-0" : "left-1/2 -translate-x-1/2";
  const side = popoverSide === "top" ? "bottom-full mb-2" : "top-full mt-2";
  return (
    <span ref={ref} className="relative inline-flex">
      <button
        type="button"
        className={className}
        aria-expanded={open}
        aria-controls={popId}
        onClick={() => setOpen((o) => !o)}
      >
        <Phone size={iconSize} aria-hidden="true" />
        {label}
      </button>
      <span
        id={popId}
        role="status"
        className={`${open ? "block" : "hidden"} absolute ${side} ${align} z-50 w-56 rounded-xl bg-ink px-3.5 py-2.5 text-left text-[0.875rem] font-normal leading-snug text-white shadow-xl`}
      >
        Calling opens at launch. For now, try the booking form to see how a request works.
      </span>
    </span>
  );
}
