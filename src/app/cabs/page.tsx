import Link from "next/link";
import { PageHeader } from "@/components/sections/PageHeader";
import { cities } from "@/data/cities";
import { siteConfig } from "@/data/siteConfig";
import { cityHref } from "@/lib/links";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Locations we cover from Deoghar",
  description: "Deoghar base with planned coverage of Jasidih, Basukinath, Ranchi, Gaya, Bodh Gaya, Rajgir and Patna by road.",
  path: "/cabs",
});

// Approximate coordinates for the schematic network map (not to scale for Jasidih).
const COORDS: Record<string, [number, number]> = {
  deoghar: [24.48, 86.7],
  jasidih: [24.66, 86.5],
  basukinath: [24.34, 87.12],
  ranchi: [23.34, 85.31],
  gaya: [24.79, 85.0],
  "bodh-gaya": [24.62, 84.99],
  rajgir: [25.03, 85.42],
  patna: [25.59, 85.14],
};
// Label placement so the close-together Deoghar cluster stays readable.
const LABEL: Record<string, { dx: number; dy: number; anchor: "start" | "end" }> = {
  deoghar: { dx: 0, dy: -22, anchor: "start" },
  jasidih: { dx: -14, dy: -8, anchor: "end" },
  basukinath: { dx: 0, dy: 28, anchor: "start" },
};
const W = 640;
const H = 520;
function project([lat, lng]: [number, number]): [number, number] {
  const x = ((lng - 84.6) / (87.4 - 84.6)) * (W - 80) + 40;
  const y = ((25.85 - lat) / (25.85 - 23.1)) * (H - 80) + 40;
  return [Math.round(x), Math.round(y)];
}

export default function CabsPage() {
  const base = project(COORDS.deoghar!);
  return (
    <>
      <PageHeader
        title="Where we drive"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Locations", path: "/cabs" },
        ]}
        intro="One base in Deoghar, with planned trips across Jharkhand and Bihar's pilgrim and heritage towns."
      />
      <div className="container-page grid items-start gap-10 py-12 md:py-14 lg:grid-cols-[1.1fr_0.9fr]">
        <figure className="rounded-[var(--radius-card)] bg-ink p-3 ring-1 ring-line lg:sticky lg:top-24">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="map-title">
            <title id="map-title">Schematic map of locations served from Deoghar</title>
            <text x="40" y="30" fill="#94A3B8" fontSize="14">
              Bihar
            </text>
            <text x={W - 120} y={H - 20} fill="#94A3B8" fontSize="14">
              Jharkhand
            </text>
            {cities
              .filter((c) => c.slug !== "deoghar")
              .map((c) => {
                const [x, y] = project(COORDS[c.slug]!);
                return (
                  <path
                    key={`l-${c.slug}`}
                    d={`M${base[0]} ${base[1]} Q ${(base[0] + x) / 2} ${Math.min(base[1], y) - 30} ${x} ${y}`}
                    className="route-dash"
                    style={{ strokeWidth: 2.5, strokeDasharray: "1 8" }}
                  />
                );
              })}
            {cities.map((c) => {
              const [x, y] = project(COORDS[c.slug]!);
              const isBase = c.isBase;
              const l = LABEL[c.slug] ?? { dx: 16, dy: 5, anchor: "start" as const };
              return (
                <a key={c.slug} href={cityHref(c.slug)} aria-label={c.name}>
                  <circle cx={x} cy={y} r={isBase ? 13 : 8} fill={isBase ? "#D97706" : "#0F172A"} stroke="#fff" strokeWidth={isBase ? 4 : 3} />
                  <text
                    x={x + l.dx}
                    y={y + l.dy}
                    textAnchor={l.anchor}
                    fill="#fff"
                    fontSize={isBase ? 20 : 16}
                    fontWeight={isBase ? 700 : 600}
                  >
                    {c.name}
                  </text>
                </a>
              );
            })}
          </svg>
          <figcaption className="px-2 pb-1 pt-2 text-[0.8125rem] text-white/60">
            Schematic, not to scale. Saffron marks our base; lines show trips planned from it.
          </figcaption>
        </figure>

        <ul className="grid content-start gap-3">
          {cities.map((c) => (
            <li key={c.slug}>
              <Link href={cityHref(c.slug)} className="block rounded-[var(--radius-ticket)] bg-card p-4 ring-1 ring-line hover:ring-ink/40">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-[1.125rem] font-semibold">
                    {c.name} <span lang="hi" className="font-normal text-muted">{c.nameHi}</span>
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.75rem] font-semibold ${
                      c.isBase ? "bg-saffron-deep text-white" : "bg-paper text-muted ring-1 ring-line"
                    }`}
                  >
                    {c.isBase ? "Base" : siteConfig.mode === "prototype" ? "Planned coverage" : "Served by road"}
                  </span>
                </span>
                <span className="mt-1 block text-[0.9375rem] text-ink-3">{c.tagline}</span>
                <span className="mt-1 block text-[0.8125rem] text-muted">{c.state}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
