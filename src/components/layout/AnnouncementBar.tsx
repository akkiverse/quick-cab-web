import Link from "next/link";
import { announcements } from "@/data/announcements";
import { activeAnnouncement, todayInIndia } from "@/lib/announcements";

// Dated campaign bar. Evaluated when the site is built, so it switches on the next
// deployment after its start date (the owner guide explains this).
export function AnnouncementBar() {
  const a = activeAnnouncement(announcements, todayInIndia());
  if (!a) return null;
  return (
    <div className="bg-ink-2 text-white">
      <p className="container-page py-2 text-center text-[0.875rem] leading-snug">
        <span>{a.text}</span>{" "}
        {a.href ? (
          <Link href={a.href} className="font-semibold text-[#FBBF24] underline underline-offset-2 hover:no-underline">
            See details
          </Link>
        ) : null}
      </p>
    </div>
  );
}
