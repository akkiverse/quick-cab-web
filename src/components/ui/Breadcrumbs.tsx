import Link from "next/link";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "./StructuredData";

export interface Crumb {
  name: string;
  path: string;
}

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const base = tone === "light" ? "text-white/70" : "text-muted";
  const current = tone === "light" ? "text-white" : "text-ink";
  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-[0.875rem] ${base}`}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={current}>
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className="underline-offset-2 hover:underline">
                      {item.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <StructuredData data={[breadcrumbSchema(items)]} />
    </>
  );
}
