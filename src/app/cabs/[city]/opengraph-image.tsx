import { cities, getCity } from "@/data/cities";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Location details";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return renderOg({ title: "Where we drive" });
  return renderOg({ kicker: `${c.name}, ${c.state}`, title: `Cab service in ${c.name}`, subtitle: c.tagline.replace(/–/g, "-") });
}
