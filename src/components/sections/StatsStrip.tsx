import { SampleFaresLabel } from "@/components/ui/Tags";

export interface Stat {
  label: string;
  value: string;
  sampleFare?: boolean;
  note?: string;
}

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <dl className="mt-6 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/15 ring-1 ring-white/15 sm:grid-cols-3 [&>div:last-child:nth-child(odd)]:col-span-2 sm:[&>div:last-child:nth-child(odd)]:col-span-1">
      {stats.map((s) => (
        <div key={s.label} className="bg-ink-2/80 px-4 py-3 backdrop-blur">
          <dt className="flex items-center gap-2 text-[0.8125rem] text-white/70">
            {s.label}
            {s.sampleFare ? <SampleFaresLabel tone="light" /> : null}
          </dt>
          <dd className="mt-0.5 text-[1.25rem] font-semibold leading-tight text-white">{s.value}</dd>
          {s.note ? <dd className="text-[0.8125rem] text-white/60">{s.note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}
