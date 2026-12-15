import Link from "next/link";
import { resolveRelated } from "@/lib/links";

export function RelatedLinks({ refs, title = "Related" }: { refs: string[]; title?: string }) {
  const items = refs.map(resolveRelated).filter((x): x is NonNullable<typeof x> => x !== null);
  if (!items.length) return null;
  const kindLabel = { route: "Route", tour: "Tour", city: "Location" } as const;
  return (
    <section aria-labelledby="related-h">
      <h2 id="related-h" className="text-[1.6rem]">
        {title}
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="block h-full rounded-[var(--radius-ticket)] bg-card p-4 ring-1 ring-line hover:ring-ink/40">
              <span className="text-[0.8125rem] font-semibold text-saffron-deep">{kindLabel[i.kind]}</span>
              <span className="mt-0.5 block font-semibold leading-snug">{i.title}</span>
              <span className="mt-1 block text-[0.875rem] text-muted">{i.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
