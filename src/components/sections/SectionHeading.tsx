import type { ReactNode } from "react";

export function SectionHeading({
  title,
  lede,
  action,
  id,
  tone = "dark",
}: {
  title: string;
  lede?: ReactNode;
  action?: ReactNode;
  id?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className={`text-[1.9rem] md:text-[2.35rem] ${tone === "light" ? "text-white" : "text-ink"}`}>
          {title}
        </h2>
        {lede ? <div className={`mt-2 text-[1.0625rem] ${tone === "light" ? "text-white/75" : "text-muted"}`}>{lede}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
