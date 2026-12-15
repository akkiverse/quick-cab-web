import Link from "next/link";
import { cities } from "@/data/cities";
import { routes } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";
import { cityHref, routeHref, staticPages, tourHref } from "@/lib/links";
import { activePhone, activeWhatsappNumber } from "@/lib/whatsapp";
import { Wordmark } from "@/components/ui/Wordmark";

const COMPANY = ["/about", "/partner-with-us", "/booking-policy", "/contact", "/privacy", "/about-this-prototype", "/cabs"];

export function SiteFooter() {
  const companyLinks = staticPages.filter((p) => COMPANY.includes(p.path));
  const wa = activeWhatsappNumber();
  const phone = activePhone();
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr_1fr]">
        <div>
          <Wordmark tone="light" />
          <p className="mt-3 max-w-xs text-[0.9375rem]">{siteConfig.tagline}.</p>
          <p className="mt-4 text-[0.9375rem]">
            Based in {siteConfig.address.city}, {siteConfig.address.state}.
          </p>
          <p className="mt-1 text-[0.9375rem]">
            {phone ? (
              <a className="underline underline-offset-2" href={`tel:${phone}`}>
                Call {phone}
              </a>
            ) : (
              "Phone: opens at launch"
            )}
            <br />
            {wa ? "WhatsApp: use the booking form" : "WhatsApp booking: opens at launch"}
          </p>
          {siteConfig.mode === "prototype" ? (
            <p className="mt-5 rounded-lg border border-dashed border-white/25 px-3 py-2.5 text-[0.875rem] text-white/70">
              This is a prototype preview with sample reviews, fares and fleet. It is not taking bookings yet.{" "}
              <Link href="/about-this-prototype" className="font-semibold text-white underline underline-offset-2">
                Learn more
              </Link>
            </p>
          ) : null}
        </div>
        <FooterCol title="Locations" links={cities.map((c) => ({ href: cityHref(c.slug), label: c.name }))} />
        <FooterCol title="Routes" links={routes.map((r) => ({ href: routeHref(r.slug), label: `${r.from} to ${r.to}` }))} />
        <div className="space-y-10">
          <FooterCol title="Tours" links={tours.map((t) => ({ href: tourHref(t.slug), label: t.name }))} />
          <FooterCol title="Company" links={companyLinks.map((p) => ({ href: p.path, label: p.title }))} />
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-[0.8125rem] text-white/55">
          © {siteConfig.brandName} (working name). Place facts are researched and sourced on each page; fares and reviews shown are samples.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-[0.9375rem] font-semibold text-white">{title}</h2>
      <ul className="mt-3 space-y-1.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[0.9375rem] hover:text-white hover:underline hover:underline-offset-2">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
