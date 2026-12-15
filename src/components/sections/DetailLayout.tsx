import type { ReactNode } from "react";

// Mobile: intro → booking widget → the rest. Desktop: content left, sticky widget right.
export function DetailLayout({ intro, widget, rest }: { intro: ReactNode; widget: ReactNode; rest: ReactNode }) {
  return (
    <div className="container-page grid gap-10 py-12 [grid-template-areas:'intro'_'widget'_'rest'] md:py-14 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-x-12 lg:[grid-template-areas:'intro_widget'_'rest_widget']">
      <div className="min-w-0 [grid-area:intro]">{intro}</div>
      <div className="[grid-area:widget] lg:sticky lg:top-24 lg:self-start">{widget}</div>
      <div className="min-w-0 space-y-12 [grid-area:rest]">{rest}</div>
    </div>
  );
}

export function ContentBlock({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-[1.6rem] md:text-[1.85rem]">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
