import { Check, Minus } from "lucide-react";

export function IncludesList({ includes, excludes }: { includes: string[]; excludes: string[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div>
        <h3 className="text-[1.0625rem]">Included</h3>
        <ul className="mt-2 space-y-2">
          {includes.map((i) => (
            <li key={i} className="flex gap-2.5 text-[0.98rem] text-ink-3">
              <Check size={18} className="mt-1 shrink-0 text-wa" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-[1.0625rem]">Not included</h3>
        <ul className="mt-2 space-y-2">
          {excludes.map((i) => (
            <li key={i} className="flex gap-2.5 text-[0.98rem] text-ink-3">
              <Minus size={18} className="mt-1 shrink-0 text-muted" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
