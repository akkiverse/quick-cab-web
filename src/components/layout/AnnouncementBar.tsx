import { announcements } from "@/data/announcements";
import { activeAnnouncement, todayInIndia } from "@/lib/announcements";
import { AnnouncementBarClient } from "./AnnouncementBarClient";

// Dated campaign bar. The server renders whatever is active at build time; in the
// browser it re-checks today's date (India time), so a campaign starts and ends on
// its dates without needing a new deployment.
export function AnnouncementBar() {
  const buildDay = todayInIndia();
  const initial = activeAnnouncement(announcements, buildDay);
  return <AnnouncementBarClient list={announcements} buildDay={buildDay} initialId={initial?.id ?? null} />;
}
