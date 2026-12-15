import { formatLongDate } from "@/lib/format";

// Shows where the place facts on a page came from. Locals and partners check these.
export function SourcesNote({ sources, updatedAt }: { sources: string[]; updatedAt: string }) {
  if (!sources.length) return null;
  return (
    <details className="rounded-[var(--radius-ticket)] bg-card px-4 py-3 text-[0.9375rem] ring-1 ring-line">
      <summary className="cursor-pointer font-semibold text-ink-3">
        Sources for the facts on this page · checked {formatLongDate(updatedAt)}
      </summary>
      <p className="mt-2 text-muted">
        Distances and times are approximate. Roads, timings and rules change, so check before you travel.
      </p>
      <ul className="mt-2 space-y-1">
        {sources.map((s) => (
          <li key={s} className="break-all">
            <a href={s} rel="nofollow noopener noreferrer" target="_blank" className="text-ink-3 underline underline-offset-2 hover:text-ink">
              {s.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
