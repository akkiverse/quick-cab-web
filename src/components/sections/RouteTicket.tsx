import Link from "next/link";
import type { Route } from "@/data/types";
import { formatINR } from "@/lib/format";
import { routeHref } from "@/lib/links";
import { SampleFaresLabel } from "@/components/ui/Tags";

function shortPlace(name: string): string {
  if (name.startsWith("Baba Baidyanath")) return "Baba Dham";
  return name.split(/ & | Dham| /)[0] ?? name;
}

// A route shown as a travel ticket: origin code, dashed path, destination.
export function RouteTicket({ route }: { route: Route }) {
  const fare = route.fareFrom?.sedan;
  return (
    <Link
      href={routeHref(route.slug)}
      className="group grid grid-cols-1 gap-3 rounded-[var(--radius-ticket)] bg-card p-4 ring-1 ring-line transition-colors hover:ring-ink/40 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-6 sm:p-5"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 min-w-[3.25rem] items-center justify-center rounded-md bg-ink px-2 text-[0.8125rem] font-bold tracking-wide text-white">
            {route.fromHubCode ?? route.from.slice(0, 3).toUpperCase()}
          </span>
          <svg className="h-3 min-w-6 flex-1" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6 L98 6" className="route-dash" style={{ strokeWidth: 2.5, strokeDasharray: "0.5 7" }} vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="inline-flex h-9 items-center justify-center rounded-md px-2.5 text-[0.8125rem] font-bold text-ink ring-1 ring-ink/30">
            {route.toHubCode ?? shortPlace(route.to)}
          </span>
        </div>
        <h3 className="mt-3 text-[1.125rem] group-hover:underline group-hover:underline-offset-4">
          {route.from} to {route.to}
        </h3>
        <p className="mt-0.5 text-[0.9375rem] text-muted">
          {route.distanceText}
          {route.durationText ? ` · ${route.durationText}` : ""}
          {route.seasonal ? ` · ${route.seasonal.label}` : ""}
        </p>
      </div>
      {fare ? (
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-line pt-3 sm:block sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 sm:text-right">
          <SampleFaresLabel />
          <p className="text-[0.875rem] text-muted sm:mt-1">
            from <span className="text-[1.25rem] font-semibold text-ink">{formatINR(fare)}</span>
          </p>
        </div>
      ) : null}
    </Link>
  );
}
