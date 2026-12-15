import Link from "next/link";
import type { Tour } from "@/data/types";
import { formatINR } from "@/lib/format";
import { tourHref } from "@/lib/links";
import { SampleFaresLabel } from "@/components/ui/Tags";

export function TourCard({ tour }: { tour: Tour }) {
  const fare = tour.fareFrom?.sedan;
  return (
    <article className="relative flex h-full flex-col rounded-[var(--radius-card)] bg-card ring-1 ring-line transition-colors hover:ring-ink/40" data-category={tour.category}>
      <div className="flex items-center justify-between gap-2 border-b border-dashed border-line px-5 py-3">
        <span className="text-[0.8125rem] font-semibold text-saffron-deep">{tour.category}</span>
        <span className="text-[0.8125rem] text-muted">{tour.duration}</span>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="text-[1.25rem]">
          <Link href={tourHref(tour.slug)} className="after:absolute after:inset-0 hover:underline hover:underline-offset-4">
            {tour.name}
          </Link>
        </h3>
        {tour.nameHi ? (
          <p lang="hi" className="text-[0.9375rem] text-muted">
            {tour.nameHi}
          </p>
        ) : null}
        <p className="mt-2 flex-1 text-[0.98rem] text-ink-3">{tour.summary}</p>
        {tour.season ? <p className="mt-2 text-[0.875rem] font-semibold text-ink">{tour.season.label}</p> : null}
        {fare ? (
          <div className="mt-4 flex items-center justify-between gap-3">
            <p className="text-[0.875rem] text-muted">
              from <span className="text-[1.125rem] font-semibold text-ink">{formatINR(fare)}</span>
            </p>
            <SampleFaresLabel />
          </div>
        ) : null}
      </div>
    </article>
  );
}
