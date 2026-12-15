import { describe, expect, it } from "vitest";
import { announcements } from "@/data/announcements";
import { activeAnnouncement, todayInIndia } from "@/lib/announcements";

describe("announcements", () => {
  it("picks the campaign active on a date, inclusive of both ends", () => {
    expect(activeAnnouncement(announcements, "2026-12-15")?.id).toBe("winter-circuit-2026");
    expect(activeAnnouncement(announcements, "2027-05-19")).toBeNull();
    expect(activeAnnouncement(announcements, "2027-05-20")?.id).toBe("shravani-2027");
    expect(activeAnnouncement(announcements, "2027-08-17")?.id).toBe("shravani-2027");
    expect(activeAnnouncement(announcements, "2027-08-18")).toBeNull();
  });

  it("uses India time for today's date", () => {
    expect(todayInIndia(new Date("2026-12-14T19:00:00Z"))).toBe("2026-12-15");
    expect(todayInIndia(new Date("2026-12-14T18:00:00Z"))).toBe("2026-12-14");
  });
});
