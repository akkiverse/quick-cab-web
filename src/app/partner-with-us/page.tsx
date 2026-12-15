import { Car, Handshake, Hotel, Landmark, TrendingUp, UserRound, type LucideIcon } from "lucide-react";
import { PartnerInterestButton } from "@/components/booking/PartnerInterestButton";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { growthRoadmap, partnerRoles, type PartnerRole } from "@/data/partners";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Partner with us: car owners, drivers, guides",
  description: "Join the founding team: attach your car, drive with us, guide pilgrims, refer hotel guests or invest in a trust-first cab service in Deoghar.",
  path: "/partner-with-us",
  indexable: true,
});

const ICONS: Record<PartnerRole["id"], LucideIcon> = {
  "car-owner": Car,
  driver: UserRound,
  guide: Landmark,
  hotel: Hotel,
  investor: TrendingUp,
};

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        title="Partner with us"
        titleHi="हमारे साथ जुड़ें"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Partner with us", path: "/partner-with-us" },
        ]}
        intro={
          siteConfig.mode === "prototype"
            ? "We're building our founding team. This site is a preview of the business we will run together."
            : "Grow with a trust-first cab service in Deoghar."
        }
      >
        <nav aria-label="Partner types" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {partnerRoles.map((r) => (
              <li key={r.id}>
                <a
                  href={`#${r.id}`}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-4 text-[0.9375rem] font-semibold text-white hover:border-white"
                >
                  {r.title.split(":")[0]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="container-page space-y-6 py-12 md:py-14">
        {partnerRoles.map((r, i) => {
          const Icon = ICONS[r.id];
          return (
            <section
              key={r.id}
              id={r.id}
              aria-labelledby={`${r.id}-h`}
              className={`grid gap-8 rounded-[var(--radius-card)] p-6 ring-1 md:p-8 lg:grid-cols-[0.9fr_1.1fr] ${
                i === 0 ? "bg-ink text-white ring-ink" : "bg-card ring-line"
              }`}
            >
              <div>
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${
                    i === 0 ? "bg-saffron text-ink" : "bg-saffron-wash text-saffron-deep ring-1 ring-saffron-line"
                  }`}
                >
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h2 id={`${r.id}-h`} className="mt-4 text-[1.85rem]">
                  {r.title}
                </h2>
                <p lang="hi" className={`mt-1 font-display text-[1.125rem] ${i === 0 ? "text-[#FBBF24]" : "text-saffron-deep"}`}>
                  {r.titleHi}: {r.lineHi}
                </p>
                <p className={`mt-3 ${i === 0 ? "text-white/80" : "text-ink-3"}`}>{r.intro}</p>
                <div className="mt-5">
                  <PartnerInterestButton label="Express interest" interestLabel={r.interestLabel} fields={r.fields} />
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className={`text-[1.0625rem] ${i === 0 ? "text-white" : ""}`}>What you get</h3>
                  <ul className="mt-2 space-y-2">
                    {r.get.map((g) => (
                      <li key={g} className={`flex gap-2.5 text-[0.98rem] ${i === 0 ? "text-white/80" : "text-ink-3"}`}>
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={`text-[1.0625rem] ${i === 0 ? "text-white" : ""}`}>What we expect</h3>
                  <ul className="mt-2 space-y-2">
                    {r.expect.map((g) => (
                      <li key={g} className={`flex gap-2.5 text-[0.98rem] ${i === 0 ? "text-white/80" : "text-ink-3"}`}>
                        <span aria-hidden="true" className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-white/60" : "bg-ink-3"}`} />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}

        <section aria-labelledby="roadmap-h" className="pt-10">
          <SectionHeading id="roadmap-h" title="How we'll grow" lede="One base first, then more coverage only where the standards can be kept." />
          <ol className="grid gap-6 md:grid-cols-4">
            {growthRoadmap.map((s, i) => (
              <li key={s.title} className="relative border-t-2 border-dashed border-saffron/70 pt-5">
                <span className="absolute -top-[0.8rem] left-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-saffron-deep text-[0.75rem] font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="text-[1.125rem]">{s.title}</h3>
                <p className="mt-1 text-[0.98rem] text-ink-3">{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 flex flex-col gap-4 rounded-[var(--radius-card)] bg-saffron-wash p-6 ring-1 ring-saffron-line md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex gap-4">
            <Handshake size={28} className="mt-1 shrink-0 text-saffron-deep" aria-hidden="true" />
            <div>
              <h2 className="text-[1.5rem]">Payouts and commissions</h2>
              <p className="mt-1 max-w-2xl text-ink-3">
                Terms are agreed individually and in writing before the first trip. We will not publish numbers on this page until
                they are final.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
