"use client";

import { useState } from "react";
import { TourCard } from "@/components/sections/TourCard";
import type { Tour } from "@/data/types";

const FILTERS = ["All", "Pilgrim", "Heritage", "Seasonal", "Local"] as const;

export function TourFilter({ tours }: { tours: Tour[] }) {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const list = active === "All" ? tours : tours.filter((t) => t.category === active);
  return (
    <div>
      <div role="group" aria-label="Filter tours" className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`min-h-[44px] rounded-full px-4 text-[0.9375rem] font-semibold ring-1 ${
              active === f ? "bg-ink text-white ring-ink" : "bg-white text-ink-3 ring-line hover:ring-ink/40"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "tour" : "tours"}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t) => (
          <TourCard key={t.slug} tour={t} />
        ))}
      </div>
    </div>
  );
}
