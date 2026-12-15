"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { openBooking, pageWidget } from "@/lib/booking-events";

// Tablet and desktop only. On mobile the sticky bar does this job.
// Hides itself while the page's own booking widget is on screen.
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [widgetVisible, setWidgetVisible] = useState(false);

  useEffect(() => {
    const el = pageWidget();
    if (!el || !("IntersectionObserver" in window)) {
      const t = window.setTimeout(() => setWidgetVisible(false), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(([entry]) => setWidgetVisible(Boolean(entry?.isIntersecting)), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <button
      type="button"
      onClick={() => openBooking()}
      aria-hidden={widgetVisible}
      tabIndex={widgetVisible ? -1 : 0}
      className={`fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-wa py-3 pl-4 pr-5 font-semibold text-white shadow-[0_12px_32px_-10px_rgb(21_128_61/0.7)] transition-[opacity,transform] duration-200 hover:bg-wa-deep md:inline-flex ${
        widgetVisible ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <MessageCircle size={20} aria-hidden="true" />
      Book on WhatsApp
    </button>
  );
}
