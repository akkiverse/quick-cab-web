import { serializeJsonLd } from "@/lib/schema";

export function StructuredData({ data }: { data: Record<string, unknown>[] }) {
  if (!data.length) return null;
  return (
    <>
      {data.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
    </>
  );
}
