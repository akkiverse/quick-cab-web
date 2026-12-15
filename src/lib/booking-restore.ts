// Decides when a half-filled booking form comes back.
// Rule: only when the visitor returns with the browser's Back/Forward buttons.
// Clicking a link (Home, the logo, a menu item) always starts a fresh form.

export function shouldRestore(o: { msSincePopstate: number; navType?: string; msSinceLoad: number }): boolean {
  if (o.msSincePopstate < 3000) return true; // client-side Back/Forward just happened
  return o.navType === "back_forward" && o.msSinceLoad < 4000; // full-page Back/Forward load
}

let lastPopstateAt = Number.NEGATIVE_INFINITY;
const loadedAt = typeof performance !== "undefined" ? performance.now() : 0;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    lastPopstateAt = performance.now();
  });
}

export function cameBackViaHistory(): boolean {
  if (typeof window === "undefined") return false;
  const now = performance.now();
  const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
  return shouldRestore({ msSincePopstate: now - lastPopstateAt, navType: nav?.type, msSinceLoad: now - loadedAt });
}

/** True when a click on this anchor would navigate to the page already on screen. */
export function isSamePageLink(a: HTMLAnchorElement, current: Location): boolean {
  if (a.target && a.target !== "_self") return false;
  const url = new URL(a.href, current.href);
  return url.origin === current.origin && url.pathname === current.pathname && !url.hash;
}
