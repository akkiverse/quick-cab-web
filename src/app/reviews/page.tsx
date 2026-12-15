import { MessageSquareReply, Send, ShieldCheck } from "lucide-react";
import { RatingBreakdown, RatingSummary, ReviewRail, SAMPLE_REVIEWS_NOTE } from "@/components/reviews/ReviewsBlock";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { ReviewDemo } from "@/components/reviews/ReviewDemo";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Traveller reviews",
  description: "What travellers say about airport pickups, darshan trips and outstation rides, and how reviews work.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const prototype = siteConfig.mode === "prototype";
  const sorted = [...reviews].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHeader
        title="Reviews"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ]}
        intro={prototype ? SAMPLE_REVIEWS_NOTE : "Honest reviews from travellers, including the ones that tell us where to improve."}
        showTemple={false}
      />
      <div className="container-page space-y-16 py-12 md:py-14">
        <section aria-labelledby="summary-h" className="grid gap-8 rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-line md:grid-cols-2 md:p-8">
          <div>
            <h2 id="summary-h" className="text-[1.6rem]">
              Rating summary
            </h2>
            <div className="mt-3">
              <RatingSummary />
            </div>
            {prototype ? (
              <p className="mt-3 text-[0.9375rem] text-muted">
                Calculated from the sample reviews below. No numbers are typed in by hand.
              </p>
            ) : null}
          </div>
          <RatingBreakdown />
        </section>

        <section aria-labelledby="all-h">
          <SectionHeading id="all-h" title="All reviews" lede={prototype ? SAMPLE_REVIEWS_NOTE : undefined} />
          <div className="hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
          <div className="md:hidden">
            <ReviewRail list={sorted} />
          </div>
        </section>

        <section aria-labelledby="write-review" className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeading
              id="write-review"
              title="Write a review"
              lede={prototype ? "Try the review form. In this preview your review is saved only in your own browser." : undefined}
            />
            <ReviewDemo />
          </div>
          <aside aria-labelledby="launch-reviews-h" className="self-start rounded-[var(--radius-card)] bg-ink p-6 text-white md:p-8">
            <h2 id="launch-reviews-h" className="text-[1.6rem]">
              How reviews will work at launch
            </h2>
            <ul className="mt-5 space-y-5">
              <li className="flex gap-3">
                <Send size={20} className="mt-1 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <p className="text-white/80">
                  <span className="font-semibold text-white">Every customer is asked.</span> After each trip, every customer gets the
                  same WhatsApp message with a link to review us on Google. Not only the happy ones.
                </p>
              </li>
              <li className="flex gap-3">
                <MessageSquareReply size={20} className="mt-1 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <p className="text-white/80">
                  <span className="font-semibold text-white">Every review gets a reply,</span> including critical ones, like the
                  3-star sample above.
                </p>
              </li>
              <li className="flex gap-3">
                <ShieldCheck size={20} className="mt-1 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <p className="text-white/80">
                  <span className="font-semibold text-white">Only real reviews.</span> The sample reviews on this preview are removed
                  before launch, and reviews appear on the site only with the customer&rsquo;s permission.
                </p>
              </li>
            </ul>
          </aside>
        </section>
      </div>
    </>
  );
}
