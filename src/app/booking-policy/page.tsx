import { PageHeader } from "@/components/sections/PageHeader";
import { IncludesList } from "@/components/sections/IncludesList";
import { fleet } from "@/data/fleet";
import { siteConfig } from "@/data/siteConfig";
import { formatINR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Booking policy: fares, waiting and cancellation",
  description: "What fares include, waiting time, night charges, cancellation and interstate charges, and how a booking is confirmed.",
  path: "/booking-policy",
  indexable: true,
});

export default function BookingPolicyPage() {
  const p = siteConfig.farePolicy;
  const nightFrom = Math.min(...fleet.filter((v) => v.outstation?.nightCharge).map((v) => v.outstation!.nightCharge!));
  return (
    <>
      <PageHeader
        title="Booking policy"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Booking policy", path: "/booking-policy" },
        ]}
        intro="Plain-language rules for fares, waiting, night driving and cancellations."
        showTemple={false}
      />
      <div className="container-page max-w-4xl space-y-12 py-12 md:py-14">
        {siteConfig.mode === "prototype" ? (
          <p className="rounded-xl bg-saffron-wash px-4 py-3 text-ink-3 ring-1 ring-saffron-line">
            <span className="font-semibold text-ink">Sample policy.</span> This shows how the policy will be presented. The final
            fares, charges and cancellation terms will be set by the owner before launch.
          </p>
        ) : null}

        <section aria-labelledby="fare-h">
          <h2 id="fare-h" className="text-[1.75rem]">
            What the fare includes
          </h2>
          <div className="mt-4">
            <IncludesList includes={p.includes} excludes={p.excludes} />
          </div>
        </section>

        <section aria-labelledby="confirm-h">
          <h2 id="confirm-h" className="text-[1.75rem]">
            How a booking is confirmed
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-ink-3">
            <li>You send the trip details on WhatsApp. The message carries a booking reference like QC-1215-K7P2.</li>
            <li>We reply with the fixed fare, the car class and any separate charges such as tolls or interstate permits.</li>
            <li>You confirm in the chat. For outstation trips we may ask for a small advance.</li>
            <li>Before pickup you receive the driver&rsquo;s name, photo and car number.</li>
          </ol>
        </section>

        <dl className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <dt className="text-[1.125rem] font-semibold">Waiting</dt>
            <dd className="mt-1 text-ink-3">
              {p.waitingNote} At airports and stations, waiting caused by a delayed flight or train is not charged.
            </dd>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <dt className="text-[1.125rem] font-semibold">Night charges</dt>
            <dd className="mt-1 text-ink-3">
              {p.nightChargeNote} Sample rates start at {formatINR(nightFrom)} per night.
            </dd>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <dt className="text-[1.125rem] font-semibold">Cancellation</dt>
            <dd className="mt-1 text-ink-3">{p.cancellationNote}</dd>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <dt className="text-[1.125rem] font-semibold">Interstate trips</dt>
            <dd className="mt-1 text-ink-3">
              Trips into Bihar (Gaya, Bodh Gaya, Rajgir, Patna, Sultanganj) or West Bengal (Asansol, Kolkata) need an interstate
              permit or entry charge for commercial vehicles. It is shown separately in your fare.
            </dd>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <dt className="text-[1.125rem] font-semibold">Temple drop points</dt>
            <dd className="mt-1 text-ink-3">
              Vehicles can only go as close to Baba Baidyanath Dham as the police allow on the day. We drop you at the nearest
              permitted point and help elders to it.
            </dd>
          </div>
          <div className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <dt className="text-[1.125rem] font-semibold">Shravani Mela</dt>
            <dd className="mt-1 text-ink-3">
              Fares and availability during Sawan may differ because of demand and vehicle restrictions. We confirm them when you
              book.
            </dd>
          </div>
        </dl>
      </div>
    </>
  );
}
