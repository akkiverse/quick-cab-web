import { getRoute, routes } from "@/data/routes";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Route details";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

const plain = (s: string) => s.replace(/≈\s?/g, "about ").replace(/–/g, "-");

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRoute(slug);
  if (!r) return renderOg({ title: "Routes from Deoghar" });
  return renderOg({
    kicker: r.fromHubCode ? `${r.fromHubCode} to ${r.to}` : "Route",
    title: `${r.from} to ${r.to} cab`,
    subtitle: plain([r.distanceText, r.durationText].filter(Boolean).join(" · ")),
  });
}
