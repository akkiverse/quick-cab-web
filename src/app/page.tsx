import Link from "next/link";
import { HeroArt } from "@/components/art/HeroArt";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { ReviewsHomeSection } from "@/components/reviews/ReviewsBlock";
import { FaqList } from "@/components/sections/FaqList";
import { FleetCards } from "@/components/sections/FleetCards";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { RouteTicket } from "@/components/sections/RouteTicket";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { StandardsList, visibleStandards } from "@/components/sections/StandardsList";
import { TourCard } from "@/components/sections/TourCard";
import { StructuredData } from "@/components/ui/StructuredData";
import { generalFaqs } from "@/data/faqs";
import { getRoute } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";
import { businessSchemasForPage } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Safe chauffeur-driven cabs in Deoghar",
  description:
    "Airport and station pickups at DGH and Jasidih, Basukinath darshan and pilgrim circuits to Bodh Gaya and Rajgir, booked in one WhatsApp message.",
  path: "/",
  indexable: true,
});

const POPULAR = ["deoghar-airport-to-baba-baidyanath-dham", "jasidih-junction-to-deoghar", "ranchi-airport-to-deoghar"];

export default function HomePage() {
  const popular = POPULAR.map((s) => getRoute(s)!).filter(Boolean);
  const chips = visibleStandards().slice(0, 4);
  const prototype = siteConfig.mode === "prototype";
  const featuredTours = tours.filter((t) => t.category !== "Seasonal");

  return (
    <>
      <StructuredData data={businessSchemasForPage("home")} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white" aria-labelledby="hero-h">
        <div className="container-page grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-16">
          <div className="relative z-10 pt-9 lg:pb-56 lg:pt-4">
            <h1 id="hero-h" className="text-[2.6rem] sm:text-[3.2rem] lg:text-[4rem]">
              Safe, chauffeur-driven cabs in Deoghar and beyond
            </h1>
            <p lang="hi" className="mt-3 font-display text-[1.3rem] text-[#FBBF24]">
              बाबा धाम की यात्रा, भरोसे के साथ
            </p>
            <p className="mt-5 max-w-xl text-[1.0625rem] text-white/80 md:text-[1.1875rem]">
              Airport and station pickups at DGH and Jasidih, the Basukinath twin-temple day, and pilgrim circuits to Bodh
              Gaya, Rajgir and Nalanda, booked in one WhatsApp message.
            </p>
            {chips.length ? (
              <div className="mt-7">
                {prototype ? <p className="mb-2 text-[0.8125rem] text-white/60">Our planned standards</p> : null}
                <ul className="flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li
                      key={c.id}
                      className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[0.875rem] text-white/90"
                    >
                      {c.title}
                    </li>
                  ))}
                  <li className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[0.875rem] text-white/90">
                    Fixed fares, agreed before you travel
                  </li>
                </ul>
              </div>
            ) : null}
          </div>

          <div aria-hidden="true" className="-mx-5 h-[190px] sm:h-[240px] lg:absolute lg:bottom-0 lg:left-0 lg:mx-0 lg:h-[300px] lg:w-[64%]">
            <HeroArt className="h-full w-full" />
          </div>

          <div className="relative z-10 -mt-16 pb-10 sm:-mt-20 lg:mt-0 lg:pb-0">
            <BookingWidget heading="Plan your ride" subheading="Fixed fare and driver details on WhatsApp before pickup." />
          </div>
        </div>
      </section>

      {/* Popular transfers */}
      <section className="py-16 md:py-20" aria-labelledby="popular-h">
        <div className="container-page">
          <SectionHeading
            id="popular-h"
            title="Popular transfers"
            lede="The three ways most pilgrims arrive: Deoghar Airport, Jasidih Junction and Ranchi Airport."
            action={
              <Link href="/routes" className="btn btn-outline">
                All routes
              </Link>
            }
          />
          <div className="grid gap-3">
            {popular.map((r) => (
              <RouteTicket key={r.slug} route={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Planned standards */}
      <section className="bg-white py-16 md:py-20" aria-labelledby="standards-h">
        <div className="container-page">
          <SectionHeading
            id="standards-h"
            title={prototype ? "Our planned standards" : "Our promise"}
            lede={
              prototype
                ? "What every trip is designed to include, and how each one works in practice. Each standard goes live only when it is in place."
                : "What every trip includes, and how each one works in practice."
            }
          />
          <StandardsList />
        </div>
      </section>

      {/* Tours */}
      <section className="py-16 md:py-20" aria-labelledby="tours-h">
        <div className="container-page">
          <SectionHeading
            id="tours-h"
            title="Tours and circuits"
            lede="One car and one driver for the whole trip, from a half-day darshan to three days across Bihar's heritage sites."
            action={
              <Link href="/tours" className="btn btn-outline">
                All tours
              </Link>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTours.map((t) => (
              <TourCard key={t.slug} tour={t} />
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-[var(--radius-card)] bg-ink p-6 text-white md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-[1.25rem]">Add a local tourist guide</h3>
              <p className="mt-1 max-w-2xl text-white/75">
                Hear the stories behind Baidyanath, Basukinath, Tapovan or Nalanda from someone who knows them. Tick one box
                when you book and the guide meets you with the car.
              </p>
            </div>
            <Link href="/tours/deoghar-local-darshan" className="btn btn-saffron shrink-0">
              See the local darshan
            </Link>
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section className="bg-white py-16 md:py-20" aria-labelledby="fleet-h">
        <div className="container-page">
          <SectionHeading
            id="fleet-h"
            title="Choose your car"
            lede="Four classes of clean AC vehicles, from a sedan for two to a 12-seat Tempo Traveller for the whole family."
            action={
              <Link href="/fleet" className="btn btn-outline">
                Compare the fleet
              </Link>
            }
          />
          <FleetCards />
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20" aria-labelledby="how-h">
        <div className="container-page">
          <SectionHeading id="how-h" title="How booking works" />
          <HowItWorks />
        </div>
      </section>

      <div className="bg-white">
        <ReviewsHomeSection />
      </div>

      <PartnerStrip />

      {/* FAQ */}
      <section className="py-16 md:py-20" aria-labelledby="faq-h">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            id="faq-h"
            title="Questions travellers ask"
            lede={
              <>
                More details are in the{" "}
                <Link href="/booking-policy" className="font-semibold text-ink underline underline-offset-2">
                  booking policy
                </Link>
                .
              </>
            }
          />
          <FaqList faqs={generalFaqs} />
        </div>
      </section>
    </>
  );
}
