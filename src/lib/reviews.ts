import type { Review } from "@/data/types";

export interface RatingStats {
  count: number;
  average: number; // one decimal
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

/** Computed from the data, never typed in by hand. */
export function ratingStats(list: Review[]): RatingStats {
  const breakdown: RatingStats["breakdown"] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let total = 0;
  for (const r of list) {
    breakdown[r.rating] += 1;
    total += r.rating;
  }
  const average = list.length ? Math.round((total / list.length) * 10) / 10 : 0;
  return { count: list.length, average, breakdown };
}

export function reviewsFor(list: Review[], opts: { routeSlug?: string; tourSlug?: string }, max = 2): Review[] {
  return list
    .filter((r) => (opts.routeSlug && r.routeSlug === opts.routeSlug) || (opts.tourSlug && r.tourSlug === opts.tourSlug))
    .slice(0, max);
}
