import { Plus } from "lucide-react";
import type { Faq } from "@/data/types";

// Native <details> accordion: keyboard accessible with no client JavaScript.
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] bg-card ring-1 ring-line">
      {faqs.map((f) => (
        <details key={f.q} className="faq group">
          <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-[1.0625rem] font-semibold">
            <span>{f.q}</span>
            <Plus size={20} className="faq-icon shrink-0 text-saffron-deep transition-transform" aria-hidden="true" />
          </summary>
          <p className="px-5 pb-5 text-[1rem] leading-relaxed text-ink-3">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
