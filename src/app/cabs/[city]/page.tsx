import { Bus, Plane, TrainFront } from "lucide-react";
import { notFound } from "next/navigation";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { PageReviews } from "@/components/reviews/PageReviews";
import { ContentBlock, DetailLayout } from "@/components/sections/DetailLayout";
import { FaqList } from "@/components/sections/FaqList";
import { PageHeader } from "@/components/sections/PageHeader";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { RouteTicket } from "@/components/sections/RouteTicket";
import { SourcesNote } from "@/components/sections/SourcesNote";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { TourCard } from "@/components/sections/TourCard";
import { StructuredData } from "@/components/ui/StructuredData";
import { cities, getCity } from "@/data/cities";
import { reviews } from "@/data/reviews";
import { getRoute } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { getTour } from "@/data/tours";
import { cityHref } from "@/lib/links";
import { businessSchemasForPage } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};
  return buildMetadata({ title: c.seo.title, description: c.seo.description, path: cityHref(c.slug), indexable: c.indexable && c.isBase });
}

const HUB_ICON = { airport: Plane, railway: TrainFront, bus: Bus } as const;

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const cityRoutes = city.routes.map((s) => getRoute(s)).filter((r) => r !== undefined);
  const cityTours = city.tours.map((s) => getTour(s)).filter((t) => t !== undefined);
  const prefill = cityRoutes[0]?.prefill;
  const cityReviews = reviews
    .filter((r) => (r.routeSlug && city.routes.includes(r.routeSlug)) || (r.tourSlug && city.tours.includes(r.tourSlug)))
    .slice(0, 2);
  const hubCodes = city.hubs.filter((h) => h.code).map((h) => h.code);

  return (
    <>
      {city.isBase ? <StructuredData data={businessSchemasForPage("city")} /> : null}
      <PageHeader
        title={`Cab service in ${city.name}`}
        titleHi={city.nameHi}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/cabs" },
          { name: city.name, path: cityHref(city.slug) },
        ]}
        intro={city.tagline}
      >
        <StatsStrip
          stats={[
            { label: "Hubs we cover", value: hubCodes.length ? hubCodes.join(" · ") : city.hubs[0]?.name ?? "—" },
            { label: "Routes", value: `${cityRoutes.length} ${cityRoutes.length === 1 ? "route" : "routes"}` },
            { label: "Tours", value: `${cityTours.length} ${cityTours.length === 1 ? "package" : "packages"}` },
          ]}
        />
      </PageHeader>

      <DetailLayout
        intro={
          <div className="space-y-8">
            {siteConfig.mode === "prototype" && !city.isBase ? (
              <p className="rounded-xl bg-card px-4 py-3 text-[0.98rem] text-ink-3 ring-1 ring-line">
                <span className="font-semibold text-ink">Planned coverage.</span> In the launch plan, {city.name} is served by trips
                to and from our Deoghar base rather than by cars stationed here.
              </p>
            ) : null}
            <ContentBlock title={`About ${city.name}`} id="about-h">
              <p className="text-[1.0625rem] leading-relaxed text-ink-3">{city.intro}</p>
            </ContentBlock>
            <ContentBlock title="Arrival points" id="hubs-h">
              <ul className="divide-y divide-line rounded-[var(--radius-card)] bg-card ring-1 ring-line">
                {city.hubs.map((h) => {
                  const Icon = HUB_ICON[h.type];
                  return (
                    <li key={h.name} className="flex gap-3 px-4 py-3">
                      <Icon size={20} className="mt-0.5 shrink-0 text-saffron-deep" aria-hidden="true" />
                      <div>
                        <p className="font-semibold leading-tight">
                          {h.name}
                          {h.code ? <span className="ml-2 rounded bg-ink px-1.5 py-0.5 text-[0.75rem] font-bold text-white">{h.code}</span> : null}
                        </p>
                        {h.note ? <p className="text-[0.9375rem] text-muted">{h.note}</p> : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </ContentBlock>
          </div>
        }
        widget={<BookingWidget defaults={prefill} heading={`Book in ${city.name}`} subheading="Pre-filled for the most common trip from here." />}
        rest={
          <>
            <ContentBlock title="Landmarks" id="landmarks-h">
              <dl className="grid gap-4 sm:grid-cols-2">
                {city.landmarks.map((l) => (
                  <div key={l.name} className="rounded-[var(--radius-ticket)] bg-card p-4 ring-1 ring-line">
                    <dt className="font-semibold">{l.name}</dt>
                    <dd className="mt-1 text-[0.9375rem] text-ink-3">{l.note}</dd>
                  </div>
                ))}
              </dl>
            </ContentBlock>
            <ContentBlock title="Local tips" id="tips-h">
              <ul className="space-y-2.5">
                {city.localTips.map((t) => (
                  <li key={t} className="flex gap-3 text-[1rem] text-ink-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                    {t}
                  </li>
                ))}
              </ul>
            </ContentBlock>
            {cityRoutes.length ? (
              <ContentBlock title={`Routes to and from ${city.name}`} id="routes-h">
                <div className="grid gap-3">
                  {cityRoutes.map((r) => (
                    <RouteTicket key={r.slug} route={r} />
                  ))}
                </div>
              </ContentBlock>
            ) : null}
            {cityTours.length ? (
              <ContentBlock title="Tours" id="tours-h">
                <div className="grid gap-4 sm:grid-cols-2">
                  {cityTours.map((t) => (
                    <TourCard key={t.slug} tour={t} />
                  ))}
                </div>
              </ContentBlock>
            ) : null}
            <PageReviews list={cityReviews} />
            <ContentBlock title={`Questions about cabs in ${city.name}`} id="faq-h">
              <FaqList faqs={city.faqs} />
            </ContentBlock>
            <RelatedLinks
              refs={cities.filter((c) => c.slug !== city.slug).slice(0, 6).map((c) => `cabs/${c.slug}`)}
              title="Other locations"
            />
            <SourcesNote sources={city.sources} updatedAt={city.updatedAt} />
          </>
        }
      />
    </>
  );
}
