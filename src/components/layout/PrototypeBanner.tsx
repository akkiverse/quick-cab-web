import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export function PrototypeBanner() {
  if (siteConfig.mode !== "prototype") return null;
  return (
    <div data-prototype-banner className="bg-[#FEF3C7] text-[#78350F]">
      <p className="container-page flex flex-wrap items-center justify-center gap-x-2 py-1.5 text-center text-[0.8125rem] leading-snug">
        <span>Prototype preview · sample content · not taking bookings yet</span>
        <Link href="/about-this-prototype" className="font-semibold underline underline-offset-2 hover:no-underline">
          What&rsquo;s real and what&rsquo;s sample
        </Link>
      </p>
    </div>
  );
}
