import { getVehicle } from "@/data/fleet";
import type { VehicleId } from "@/data/types";
import { formatINR } from "@/lib/format";
import { SampleFaresLabel } from "@/components/ui/Tags";
import { VehicleArt } from "@/components/art/VehicleArt";

export function FareTable({
  fareFrom,
  basis,
  suited,
}: {
  fareFrom: Partial<Record<VehicleId, number>> | null;
  basis: string;
  suited: VehicleId[];
}) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-card ring-1 ring-line">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
        <p className="text-[0.9375rem] text-muted">{basis}</p>
        <SampleFaresLabel />
      </div>
      <ul className="divide-y divide-line">
        {suited.map((id) => {
          const v = getVehicle(id);
          if (!v) return null;
          const fare = fareFrom?.[id];
          return (
            <li key={id} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 px-4 py-3">
              <VehicleArt id={id} className="h-auto w-[4.5rem]" />
              <div className="min-w-0">
                <p className="font-semibold leading-tight">{v.label}</p>
                <p className="text-[0.875rem] text-muted">
                  {v.examples.join(" / ")} · {v.seats} seats · {v.bags} bags
                </p>
              </div>
              <p className="text-right text-[1.0625rem] font-semibold">{fare ? formatINR(fare) : "Ask"}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
