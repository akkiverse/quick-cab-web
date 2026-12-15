import type { Announcement } from "./types";

// Dated campaign banners. Each shows only between its start and end dates (inclusive,
// India time). The bar shows at most one: the first active item in this list.

export const announcements: Announcement[] = [
  {
    id: "shravani-2027",
    text: "Shravani Mela 2027 is expected from about 19 July. Sawan cars sell out early: plan your trip now.",
    href: "/tours/shravani-mela-special",
    start: "2027-05-20",
    end: "2027-08-17",
  },
  {
    id: "winter-circuit-2026",
    text: "Winter is the season for Bodh Gaya, Rajgir and Nalanda. See the 3-day circuit from Deoghar.",
    href: "/tours/bodh-gaya-rajgir-nalanda-circuit",
    start: "2026-10-01",
    end: "2027-03-15",
  },
];
