import { CarFront, Headset, IdCard, Landmark, MapPinned, ShieldCheck, Shirt, type LucideIcon } from "lucide-react";
import { serviceStandards, siteConfig } from "@/data/siteConfig";
import type { ServiceStandard } from "@/data/types";
import { PlannedTag } from "@/components/ui/Tags";

const ICONS: Record<ServiceStandard["id"], LucideIcon> = {
  driverDetailsBeforePickup: IdCard,
  liveLocationSharing: MapPinned,
  policeVerifiedDrivers: ShieldCheck,
  uniformedDrivers: Shirt,
  dispatch24x7: Headset,
  backupVehicle: CarFront,
  guideCertified: Landmark,
  guideService: Landmark,
  acVehiclesOnly: CarFront,
  interstatePermit: CarFront,
};

/** Prototype: every standard with a "Planned standard" label. Live: only flags that are true. */
export function visibleStandards(): ServiceStandard[] {
  if (siteConfig.mode === "prototype") return serviceStandards;
  return serviceStandards.filter((s) => siteConfig.operations[s.id] === true);
}

export function StandardsList({ limit }: { limit?: number }) {
  const list = visibleStandards().slice(0, limit);
  const prototype = siteConfig.mode === "prototype";
  return (
    <ul className="grid gap-x-10 gap-y-7 md:grid-cols-2">
      {list.map((s) => {
        const Icon = ICONS[s.id];
        return (
          <li key={s.id} className="flex gap-4" data-standard={s.id}>
            <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron-wash text-saffron-deep ring-1 ring-saffron-line">
              <Icon size={21} aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-[1.125rem]">{s.title}</h3>
                {prototype ? <PlannedTag /> : null}
              </div>
              <p lang="hi" className="text-[0.875rem] text-muted">
                {s.titleHi}
              </p>
              <p className="mt-1 text-[0.98rem] text-ink-3">{s.how}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
