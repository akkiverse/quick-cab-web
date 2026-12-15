import { siteConfig } from "@/data/siteConfig";
import type { Review } from "@/data/types";
import { formatMonthYear, initials } from "@/lib/format";
import { SampleTag } from "@/components/ui/Tags";
import { Stars } from "./Stars";

export function ReviewCard({ review, badge }: { review: Review; badge?: React.ReactNode }) {
  const isHindi = /[ऀ-ॿ]/.test(review.text);
  return (
    <article className="flex h-full flex-col rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line" data-review={review.id}>
      <header className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-semibold text-white"
        >
          {initials(review.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-tight">
            {review.name}
            {review.city ? <span className="font-normal text-muted"> · {review.city}</span> : null}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Stars rating={review.rating} />
            <span className="text-[0.8125rem] text-muted">{formatMonthYear(review.date)}</span>
          </div>
        </div>
        {badge ?? (review.sample ? <SampleTag /> : null)}
      </header>
      <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-ink-3" lang={isHindi ? "hi" : undefined}>
        {review.text}
      </p>
      {review.tripType ? <p className="mt-3 text-[0.8125rem] font-semibold text-muted">{review.tripType}</p> : null}
      {review.ownerReply ? (
        <div className="mt-3 rounded-lg border-l-[3px] border-saffron bg-saffron-wash px-3 py-2.5">
          <p className="text-[0.8125rem] font-semibold text-ink">Reply from {siteConfig.brandName}</p>
          <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-ink-3">{review.ownerReply.text}</p>
        </div>
      ) : null}
    </article>
  );
}
