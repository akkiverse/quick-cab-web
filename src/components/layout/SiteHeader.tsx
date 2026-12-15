import Link from "next/link";
import { CallButton } from "@/components/booking/CallButton";
import { Wordmark } from "@/components/ui/Wordmark";
import { MobileMenu } from "./MobileMenu";

const NAV = [
  { href: "/routes", label: "Routes" },
  { href: "/tours", label: "Tours" },
  { href: "/fleet", label: "Fleet" },
  { href: "/reviews", label: "Reviews" },
  { href: "/partner-with-us", label: "Partner with us" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-page relative flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Home" className="rounded-md">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-[0.9875rem] font-semibold text-ink-3 hover:bg-paper hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden md:inline-flex">
            <CallButton className="btn btn-outline min-h-[42px] py-2" />
          </span>
          <MobileMenu links={[...NAV, { href: "/cabs", label: "Locations" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }]} />
        </div>
      </div>
    </header>
  );
}
