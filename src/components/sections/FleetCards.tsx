import { Luggage, Users } from "lucide-react";
import { fleet } from "@/data/fleet";
import { formatINR } from "@/lib/format";
import { BookThisButton } from "@/components/booking/BookThisButton";
import { VehicleArt } from "@/components/art/VehicleArt";
import { SampleFaresLabel } from "@/components/ui/Tags";

export function FleetCards({ bookHref }: { bookHref?: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {fleet
        .filter((v) => v.available)
        .map((v) => (
          <li key={v.id} className="flex flex-col rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
            <VehicleArt id={v.id} className="h-auto w-full max-w-[220px]" />
            <h3 className="mt-3 text-[1.1875rem]">{v.label}</h3>
            <p className="text-[0.9375rem] text-muted">{v.examples.join(" / ")} or similar</p>
            <p className="mt-2 flex gap-4 text-[0.9375rem] text-ink-3">
              <span className="inline-flex items-center gap-1.5">
                <Users size={16} aria-hidden="true" /> {v.seats} seats
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Luggage size={16} aria-hidden="true" /> {v.bags} bags
              </span>
            </p>
            <p className="mt-2 flex-1 text-[0.9375rem] text-ink-3">Best for {v.bestFor[0]}.</p>
            <div className="mt-4 border-t border-dashed border-line pt-3">
              <div className="flex items-center justify-between gap-2">
                <SampleFaresLabel />
                {v.outstation ? <span className="text-[0.8125rem] text-muted">₹{v.outstation.perKm}/km outstation</span> : null}
              </div>
              {v.transferFareFrom ? (
                <p className="mt-1 text-[0.875rem] text-muted">
                  Transfers from <span className="text-[1.125rem] font-semibold text-ink">{formatINR(v.transferFareFrom)}</span>
                </p>
              ) : null}
            </div>
            <BookThisButton prefill={{ car: v.id }} href={bookHref} className="btn btn-outline mt-4 w-full">
              Book this car
            </BookThisButton>
          </li>
        ))}
    </ul>
  );
}
