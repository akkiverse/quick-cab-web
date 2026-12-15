import { getTour, tours } from "@/data/tours";
import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Tour details";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) return renderOg({ title: "Tours and packages" });
  return renderOg({ kicker: `${t.category} tour`, title: t.name, subtitle: t.duration.replace(/–/g, "-") });
}
