import { PageHeader } from "@/components/sections/PageHeader";
import { FleetCards } from "@/components/sections/FleetCards";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SampleFaresLabel } from "@/components/ui/Tags";
import { fleet } from "@/data/fleet";
import { siteConfig } from "@/data/siteConfig";
import { formatINR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our fleet and sample fares",
  description: "Executive Sedan, Family MPV, Premium SUV and 12-seat Tempo Traveller, with sample transfer and outstation fares.",
  path: "/fleet",
});

export default function FleetPage() {
  const list = fleet.filter((v) => v.available);
  return (
    <>
      <PageHeader
        title="Our fleet"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
        ]}
        intro="Four classes of clean AC vehicles. Pick one when you book, or let us suggest the right car for your group and luggage."
        showTemple={false}
      />
      <div className="container-page space-y-16 py-12 md:py-14">
        <section aria-labelledby="classes-h">
          <SectionHeading
            id="classes-h"
            title="Vehicle classes"
            lede={
              siteConfig.mode === "prototype"
                ? "Fleet size and fares on this page are samples for the prototype. Illustrations, not photos of our cars."
                : undefined
            }
          />
          <FleetCards />
        </section>

        <section aria-labelledby="compare-h">
          <SectionHeading id="compare-h" title="Compare at a glance" lede={<SampleFaresLabel />} />
          <div className="overflow-x-auto rounded-[var(--radius-card)] bg-card ring-1 ring-line">
            <table className="w-full min-w-[44rem] text-left text-[0.9375rem]">
              <caption className="sr-only">Vehicle comparison with sample fares</caption>
              <thead className="bg-paper text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Class
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Seats · bags
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Transfers from
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Outstation per km
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Minimum per day
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Driver allowance
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Night charge
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-ink-3">
                {list.map((v) => (
                  <tr key={v.id}>
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">
                      {v.label}
                      <span className="block text-[0.8125rem] font-normal text-muted">{v.examples.join(" / ")}</span>
                    </th>
                    <td className="px-4 py-3">
                      {v.seats} · {v.bags}
                    </td>
                    <td className="px-4 py-3">{v.transferFareFrom ? formatINR(v.transferFareFrom) : "—"}</td>
                    <td className="px-4 py-3">{v.outstation ? `₹${v.outstation.perKm}` : "—"}</td>
                    <td className="px-4 py-3">{v.outstation ? `${v.outstation.minKmPerDay} km` : "—"}</td>
                    <td className="px-4 py-3">{v.outstation ? `${formatINR(v.outstation.driverAllowancePerDay)}/day` : "—"}</td>
                    <td className="px-4 py-3">{v.outstation?.nightCharge ? `${formatINR(v.outstation.nightCharge)}/night` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="how-fares-h" className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 id="how-fares-h" className="text-[1.6rem]">
              How fares work
            </h2>
            <ul className="mt-4 space-y-3 text-ink-3">
              <li>
                <span className="font-semibold text-ink">Transfers</span> have one fixed price for the trip, airport or station to your
                hotel.
              </li>
              <li>
                <span className="font-semibold text-ink">Outstation days</span> are charged per km with a minimum distance per day,
                plus the driver&rsquo;s daily allowance. Driving between 10 PM and 6 AM adds a night charge.
              </li>
              <li>
                <span className="font-semibold text-ink">Tolls, parking and interstate permits</span> are shown separately, never
                hidden in the fare.
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-[1.6rem]">Every car, every trip</h2>
            <ul className="mt-4 space-y-3 text-ink-3">
              <li>Cleaned before each trip, with AC checked before outstation runs.</li>
              <li>Bottled water and a phone charger on board.</li>
              <li>Commercial registration, permit and insurance kept current.</li>
              <li>Right-sized car suggested for your group and luggage.</li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
