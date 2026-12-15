import { notFound } from "next/navigation";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { PageReviews } from "@/components/reviews/PageReviews";
import { ContentBlock, DetailLayout } from "@/components/sections/DetailLayout";
import { FaqList } from "@/components/sections/FaqList";
import { FareTable } from "@/components/sections/FareTable";
import { IncludesList } from "@/components/sections/IncludesList";
import { PageHeader } from "@/components/sections/PageHeader";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { SourcesNote } from "@/components/sections/SourcesNote";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { StructuredData } from "@/components/ui/StructuredData";
import { announcements } from "@/data/announcements";
import { getTour, tours } from "@/data/tours";
import { formatINR, formatLongDate } from "@/lib/format";
import { tourHref } from "@/lib/links";
import { businessSchemasForPage } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) return {};
  return buildMetadata({ title: t.seo.title, description: t.seo.description, path: tourHref(t.slug), indexable: t.indexable });
}

export default async function TourPage({ params }: Props) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const fare = tour.fareFrom?.sedan;
  const campaign = announcements.find((a) => a.href === tourHref(tour.slug));

  return (
    <>
      <StructuredData data={businessSchemasForPage("tour", tour)} />
      <PageHeader
        title={tour.name}
        titleHi={tour.nameHi}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Tours", path: "/tours" },
          { name: tour.name, path: tourHref(tour.slug) },
        ]}
        intro={tour.summary}
      >
        <StatsStrip
          stats={[
            { label: "Duration", value: tour.duration },
            { label: "Starts from", value: tour.startsFrom.slice(0, 2).join(" or ") },
            fare
              ? { label: "Sedan from", value: formatINR(fare), sampleFare: true, note: tour.fareBasis }
              : { label: "Fare", value: "Get fare on WhatsApp" },
          ]}
        />
      </PageHeader>

      <DetailLayout
        intro={
          <div className="space-y-8">
            {tour.category === "Seasonal" && campaign ? (
              <div className="overflow-hidden rounded-[var(--radius-card)] ring-1 ring-line">
                <p className="bg-paper px-4 py-2 text-[0.8125rem] text-muted">
                  How the dated campaign banner will look. It appears at the top of every page from{" "}
                  {formatLongDate(campaign.start)} to {formatLongDate(campaign.end)}.
                </p>
                <p className="bg-ink-2 px-4 py-2.5 text-center text-[0.9375rem] text-white">
                  {campaign.text} <span className="font-semibold text-[#FBBF24] underline underline-offset-2">See details</span>
                </p>
              </div>
            ) : null}
            {tour.season ? (
              <p className="rounded-xl bg-saffron-wash px-4 py-3 text-[0.98rem] text-ink-3 ring-1 ring-saffron-line">
                <span className="font-semibold text-ink">Season:</span> {tour.season.label}
                {tour.category === "Seasonal" ? ". Official dates are announced by the Deoghar administration; check before you travel." : "."}
              </p>
            ) : null}
            <ContentBlock title="About this tour" id="overview-h">
              <p className="text-[1.0625rem] leading-relaxed text-ink-3">{tour.overview}</p>
            </ContentBlock>
          </div>
        }
        widget={<BookingWidget defaults={{ ...tour.prefill, tour: tour.slug }} heading="Book this tour" subheading={`${tour.name}, pre-filled for you.`} />}
        rest={
          <>
            <ContentBlock title="Itinerary" id="itinerary-h">
              <ol className="relative space-y-6 border-l-2 border-dashed border-saffron/60 pl-6">
                {tour.itinerary.map((step, i) => (
                  <li key={step.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.15rem] top-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[0.8125rem] font-bold text-white ring-4 ring-paper"
                    >
                      {i + 1}
                    </span>
                    <h3 className="text-[1.0625rem]">{step.title}</h3>
                    <p className="mt-1 text-[0.98rem] text-ink-3">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </ContentBlock>
            <ContentBlock title="Included and not included" id="incl-h">
              <IncludesList includes={tour.includes} excludes={tour.excludes} />
              {tour.guideAddOn ? (
                <p className="mt-5 rounded-xl bg-card px-4 py-3 text-[0.98rem] text-ink-3 ring-1 ring-line">
                  <span className="font-semibold text-ink">Local guide:</span> optional. Tick &ldquo;Add local tourist guide&rdquo;
                  when you book and the guide meets you with the car.
                </p>
              ) : null}
            </ContentBlock>
            <ContentBlock title="Cars for this tour" id="cars-h">
              <FareTable fareFrom={tour.fareFrom} basis={tour.fareBasis} suited={tour.suitedVehicles} />
            </ContentBlock>
            <PageReviews tourSlug={tour.slug} />
            <ContentBlock title="Questions about this tour" id="faq-h">
              <FaqList faqs={tour.faqs} />
            </ContentBlock>
            <RelatedLinks refs={tour.related} title="Related routes and tours" />
            <SourcesNote sources={tour.sources} updatedAt={tour.updatedAt} />
          </>
        }
      />
    </>
  );
}
