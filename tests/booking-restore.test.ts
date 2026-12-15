import { describe, expect, it } from "vitest";
import { shouldRestore } from "@/lib/booking-restore";

describe("when a half-filled booking form comes back", () => {
  it("comes back right after Back/Forward inside the site", () => {
    expect(shouldRestore({ msSincePopstate: 200, navType: "navigate", msSinceLoad: 60_000 })).toBe(true);
  });

  it("comes back on a full-page Back/Forward load", () => {
    expect(shouldRestore({ msSincePopstate: Infinity, navType: "back_forward", msSinceLoad: 300 })).toBe(true);
  });

  it("starts fresh after clicking a link such as Home", () => {
    expect(shouldRestore({ msSincePopstate: Infinity, navType: "navigate", msSinceLoad: 60_000 })).toBe(false);
    expect(shouldRestore({ msSincePopstate: 10_000, navType: "navigate", msSinceLoad: 60_000 })).toBe(false);
  });

  it("starts fresh on a reload or a later link click after a Back load", () => {
    expect(shouldRestore({ msSincePopstate: Infinity, navType: "reload", msSinceLoad: 300 })).toBe(false);
    expect(shouldRestore({ msSincePopstate: Infinity, navType: "back_forward", msSinceLoad: 30_000 })).toBe(false);
  });
});
