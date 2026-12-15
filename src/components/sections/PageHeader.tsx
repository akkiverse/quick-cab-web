import type { ReactNode } from "react";
import { PageArt } from "@/components/art/PageArt";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

export function PageHeader({
  title,
  titleHi,
  intro,
  crumbs,
  children,
  showTemple = true,
}: {
  title: string;
  titleHi?: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  showTemple?: boolean;
}) {
  return (
    <div className="relative overflow-hidden bg-ink text-white">
      <div className="container-page relative z-10 pb-24 pt-7 md:pb-28 md:pt-9">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 max-w-3xl text-[2.35rem] md:text-[3.25rem]">{title}</h1>
        {titleHi ? (
          <p lang="hi" className="mt-1 font-display text-[1.25rem] text-[#FBBF24]/90">
            {titleHi}
          </p>
        ) : null}
        {intro ? <div className="mt-4 max-w-2xl text-[1.0625rem] text-white/80 md:text-[1.125rem]">{intro}</div> : null}
        {children}
      </div>
      <PageArt className="absolute inset-x-0 bottom-0 h-[96px] w-full md:h-[120px]" showTemple={showTemple} />
    </div>
  );
}
