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
import { getRoute, routes } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { formatINR } from "@/lib/format";
import { routeHref } from "@/lib/links";
import { businessSchemasForPage } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const r = getRoute(slug);
  if (!r) return {};
  return buildMetadata({ title: r.seo.title, description: r.seo.description, path: routeHref(r.slug), indexable: r.indexable });
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  const fare = route.fareFrom?.sedan;
  const title = `${route.from} to ${route.to} cab`;

  return (
    <>
      <StructuredData data={businessSchemasForPage("route", route)} />
      <PageHeader
        title={title}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Routes", path: "/routes" },
          { name: `${route.from} to ${route.to}`, path: routeHref(route.slug) },
        ]}
        intro={route.seo.description}
      >
        <StatsStrip
          stats={[
            { label: "Distance (approx.)", value: route.distanceText },
            { label: "Time (approx.)", value: route.durationText ?? "Varies" },
            fare
              ? { label: "Sedan from", value: formatINR(fare), sampleFare: true, note: route.fareBasis }
              : { label: "Fare", value: "Get fare on WhatsApp" },
          ]}
        />
      </PageHeader>

      <DetailLayout
        intro={
          <div className="space-y-8">
            {route.seasonal ? (
              <p className="rounded-xl bg-saffron-wash px-4 py-3 text-[0.98rem] text-ink-3 ring-1 ring-saffron-line">
                <span className="font-semibold text-ink">{route.seasonal.label}.</span> {route.seasonal.note}
              </p>
            ) : null}
            <ContentBlock title="About this route" id="overview-h">
              <p className="text-[1.0625rem] leading-relaxed text-ink-3">{route.overview}</p>
            </ContentBlock>
            <ContentBlock title="What to expect" id="highlights-h">
              <ul className="space-y-2.5">
                {route.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[1rem] text-ink-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                    {h}
                  </li>
                ))}
              </ul>
            </ContentBlock>
          </div>
        }
        widget={
          <BookingWidget
            defaults={route.prefill}
            heading="Book this route"
            subheading={`${route.from} to ${route.to}, pre-filled for you.`}
          />
        }
        rest={
          <>
            <ContentBlock title="Road notes" id="road-h">
              {route.via ? (
                <p className="mb-2 text-[0.98rem] font-semibold text-ink">Usual route: {route.via.replace(/^Usually via /, "via ")}</p>
              ) : null}
              <p className="text-[1rem] leading-relaxed text-ink-3">{route.roadNotes}</p>
            </ContentBlock>
            <ContentBlock title="Cars for this trip" id="cars-h">
              <FareTable fareFrom={route.fareFrom} basis={route.fareBasis} suited={route.suitedVehicles} />
            </ContentBlock>
            <ContentBlock title="What the fare covers" id="fare-h">
              <IncludesList includes={siteConfig.farePolicy.includes} excludes={siteConfig.farePolicy.excludes} />
            </ContentBlock>
            <PageReviews routeSlug={route.slug} />
            <ContentBlock title="Questions about this route" id="faq-h">
              <FaqList faqs={route.faqs} />
            </ContentBlock>
            <RelatedLinks refs={route.related} title="Related routes and tours" />
            <SourcesNote sources={route.sources} updatedAt={route.updatedAt} />
          </>
        }
      />
    </>
  );
}
