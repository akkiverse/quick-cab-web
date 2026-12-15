import Link from "next/link";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/siteConfig";
import type { Review } from "@/data/types";
import { reviewsFor } from "@/lib/reviews";
import { ContentBlock } from "@/components/sections/DetailLayout";
import { ReviewCard } from "./ReviewCard";
import { SAMPLE_REVIEWS_NOTE } from "./ReviewsBlock";

export function PageReviews({ routeSlug, tourSlug, list }: { routeSlug?: string; tourSlug?: string; list?: Review[] }) {
  const items = list ?? reviewsFor(reviews, { routeSlug, tourSlug });
  if (!items.length) return null;
  return (
    <ContentBlock title="From travellers" id="page-reviews-h">
      {siteConfig.mode === "prototype" ? <p className="-mt-2 mb-4 text-[0.9375rem] text-muted">{SAMPLE_REVIEWS_NOTE}</p> : null}
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>
      <Link href="/reviews" className="mt-4 inline-block font-semibold text-ink underline underline-offset-2">
        See all reviews
      </Link>
    </ContentBlock>
  );
}
