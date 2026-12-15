import Link from "next/link";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/siteConfig";
import type { Review } from "@/data/types";
import { ratingStats } from "@/lib/reviews";
import { ReviewCard } from "./ReviewCard";
import { Stars } from "./Stars";

export const SAMPLE_REVIEWS_NOTE = "Sample reviews for this prototype. Real customer reviews will replace them at launch.";

export function RatingSummary({ list = reviews }: { list?: Review[] }) {
  const s = ratingStats(list);
  if (!s.count) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="font-display text-[2.5rem] leading-none">{s.average.toFixed(1)}</span>
      <Stars rating={Math.round(s.average)} size={18} />
      <span className="text-[0.9375rem] text-muted">
        average of {s.count} {siteConfig.mode === "prototype" ? "sample reviews" : "reviews"}
      </span>
    </div>
  );
}

export function RatingBreakdown({ list = reviews }: { list?: Review[] }) {
  const s = ratingStats(list);
  return (
    <ul className="space-y-1.5" aria-label="Rating breakdown">
      {([5, 4, 3, 2, 1] as const).map((n) => {
        const count = s.breakdown[n];
        const pct = s.count ? Math.round((count / s.count) * 100) : 0;
        return (
          <li key={n} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-3 text-[0.9375rem]">
            <span className="text-muted">{n} star</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-line">
              <span className="block h-full rounded-full bg-saffron" style={{ width: `${pct}%` }} />
            </span>
            <span className="text-right text-muted">{count}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function ReviewRail({ list = reviews }: { list?: Review[] }) {
  return (
    <div className="rail" role="list" aria-label="Reviews">
      {list.map((r) => (
        <div role="listitem" key={r.id}>
          <ReviewCard review={r} />
        </div>
      ))}
    </div>
  );
}

export function ReviewsHomeSection() {
  if (!reviews.length) return null;
  return (
    <section className="py-16 md:py-20" aria-labelledby="reviews-h">
      <div className="container-page">
        <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="reviews-h" className="text-[1.9rem] md:text-[2.35rem]">
              What travellers say
            </h2>
            {siteConfig.mode === "prototype" ? <p className="mt-2 text-muted">{SAMPLE_REVIEWS_NOTE}</p> : null}
            <div className="mt-3">
              <RatingSummary />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/reviews#write-review" className="btn btn-outline">
              Write a review
            </Link>
            <Link href="/reviews" className="btn btn-ink">
              See all reviews
            </Link>
          </div>
        </div>
        <ReviewRail />
      </div>
    </section>
  );
}
