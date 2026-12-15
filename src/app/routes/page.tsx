import { PageHeader } from "@/components/sections/PageHeader";
import { RouteTicket } from "@/components/sections/RouteTicket";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { routes } from "@/data/routes";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Routes: airport, station and outstation cabs",
  description: "Airport and station transfers in Deoghar and outstation cabs to Basukinath, Ranchi, Gaya, Rajgir, Patna, Dhanbad, Asansol and Kolkata.",
  path: "/routes",
});

export default function RoutesPage() {
  const transfers = routes.filter((r) => r.group === "transfer");
  const outstation = routes.filter((r) => r.group === "outstation");
  return (
    <>
      <PageHeader
        title="Routes"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Routes", path: "/routes" },
        ]}
        intro="Every route has a researched distance and travel time, a sample fixed fare and notes on the road. Tap a route to book it pre-filled."
      />
      <div className="container-page space-y-14 py-12 md:py-14">
        <section aria-labelledby="transfers-h">
          <SectionHeading id="transfers-h" title="Airport and station transfers" lede="Pickups at DGH, Jasidih Junction and Ranchi Airport, with flights and trains tracked." />
          <div className="grid gap-3">
            {transfers.map((r) => (
              <RouteTicket key={r.slug} route={r} />
            ))}
          </div>
        </section>
        <section aria-labelledby="outstation-h">
          <SectionHeading id="outstation-h" title="Outstation" lede="Fixed one-way or return fares. Tolls, parking and interstate charges are shown separately." />
          <div className="grid gap-3">
            {outstation.map((r) => (
              <RouteTicket key={r.slug} route={r} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
