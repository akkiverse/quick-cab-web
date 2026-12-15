import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/sections/PageHeader";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About this prototype",
  description: "What is real and what is sample in this preview, and what comes next before the service launches.",
  path: "/about-this-prototype",
});

const REAL = [
  "Places, distances, travel times, airport and station codes, and temple and festival facts. Each page lists its sources.",
  "The booking flow: the form, the WhatsApp message it writes and the booking reference.",
  "The review flow, including the consent step the live site will need.",
  "The standards we are committing to, and the way each one will work in practice.",
];
const SAMPLE = [
  "Reviews: written examples, each marked Sample. Real customer reviews replace them at launch.",
  "Fares: realistic sample fares based on typical local rates, marked Sample fares.",
  "Fleet size and car classes: the plan, not cars we already run. Pictures are illustrations.",
  `The name "${siteConfig.brandName}": a working name. The registered name will replace it.`,
  "The founder's note on the About page: a draft for the founder to rewrite.",
];
const NEXT = [
  "Business registration and the final name and domain",
  "Commercial permits, insurance and driver verification",
  "The live site taking real bookings on a business WhatsApp number",
  "A Google Business Profile so travellers can find and review us",
];

export default function AboutPrototypePage() {
  if (siteConfig.mode !== "prototype") notFound();
  return (
    <>
      <PageHeader
        title="About this prototype"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About this prototype", path: "/about-this-prototype" },
        ]}
        intro="This site shows exactly how the business will look and work, so partners can see it before launch. It is not taking bookings yet, and search engines are asked not to list it."
        showTemple={false}
      />
      <div className="container-page grid gap-6 py-12 md:grid-cols-3 md:py-14">
        <section aria-labelledby="real-h" className="rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-line">
          <h2 id="real-h" className="text-[1.6rem]">
            What&rsquo;s real
          </h2>
          <ul className="mt-4 space-y-3 text-ink-3">
            {REAL.map((t) => (
              <li key={t} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-wa" />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="sample-h" className="rounded-[var(--radius-card)] bg-saffron-wash p-6 ring-1 ring-saffron-line">
          <h2 id="sample-h" className="text-[1.6rem]">
            What&rsquo;s sample
          </h2>
          <ul className="mt-4 space-y-3 text-ink-3">
            {SAMPLE.map((t) => (
              <li key={t} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-deep" />
                {t}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="next-h" className="rounded-[var(--radius-card)] bg-ink p-6 text-white">
          <h2 id="next-h" className="text-[1.6rem]">
            What comes next
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-white/80">
            {NEXT.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </section>
        <section className="md:col-span-3 flex flex-col gap-4 rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-line md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="text-[1.6rem]">How to get involved</h2>
            <p className="mt-1 max-w-2xl text-ink-3">
              Car owners, drivers, guides, hotels and investors: see what partnership looks like and send an expression of interest.
            </p>
          </div>
          <Link href="/partner-with-us" className="btn btn-saffron shrink-0">
            Partner with us
          </Link>
        </section>
      </div>
    </>
  );
}
