import type { Announcement } from "@/data/types";

/** Today's date in India (YYYY-MM-DD), independent of the server's timezone. */
export function todayInIndia(now: Date = new Date()): string {
  // Accepts no argument when used as a useSyncExternalStore snapshot.
  const ist = new Date(now.getTime() + (5 * 60 + 30) * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

export function activeAnnouncement(list: Announcement[], today: string): Announcement | null {
  return list.find((a) => a.start <= today && today <= a.end) ?? null;
}
