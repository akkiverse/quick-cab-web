import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { StandardsList } from "@/components/sections/StandardsList";
import { founderNote, values } from "@/data/about";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About us: why Deoghar, why trust first",
  description: "A trust-first cab service for pilgrims and families in Deoghar: verified drivers, fixed fares and honest advice.",
  path: "/about",
  indexable: true,
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Why Deoghar, why trust first"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
        intro={`${siteConfig.brandName} is being built in ${siteConfig.address.city} for pilgrims, families, seniors, solo women travellers and business visitors.`}
      />
      <div className="container-page space-y-16 py-12 md:py-14">
        <section aria-labelledby="note-h" className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 id="note-h" className="text-[1.9rem]">
              {founderNote.heading}
            </h2>
            {founderNote.isDraft ? (
              <p className="mt-3 inline-block rounded-md border border-dashed border-saffron-deep/60 bg-saffron-wash px-2 py-1 text-[0.8125rem] font-semibold text-saffron-deep">
                Draft founder&rsquo;s note: the founder will replace this with their own words
              </p>
            ) : null}
          </div>
          <div className="space-y-4 text-[1.125rem] leading-relaxed text-ink-3">
            {founderNote.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="font-display text-[1.25rem] text-ink">{founderNote.signoff}</p>
          </div>
        </section>

        <section aria-labelledby="values-h">
          <SectionHeading id="values-h" title="What we stand for" />
          <dl className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
                <dt className="text-[1.125rem] font-semibold">{v.title}</dt>
                <dd className="mt-1 text-ink-3">{v.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="std-h">
          <SectionHeading
            id="std-h"
            title={siteConfig.mode === "prototype" ? "Our planned standards" : "Our promise"}
            lede="How drivers will be selected and what every trip includes."
          />
          <StandardsList />
        </section>

        <section className="rounded-[var(--radius-card)] bg-ink p-6 text-white md:p-8" aria-labelledby="join-h">
          <h2 id="join-h" className="text-[1.75rem]">
            Building the founding team
          </h2>
          <p className="mt-2 max-w-2xl text-white/80">
            We are looking for car owners, professional drivers, local guides, hotel partners and investors who share these values.
          </p>
          <Link href="/partner-with-us" className="btn btn-saffron mt-5">
            Partner with us
          </Link>
        </section>
      </div>
    </>
  );
}
