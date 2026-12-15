// Honesty labels required in prototype mode. Never remove them, including for demos.

export function SampleTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-dashed border-saffron-deep/70 bg-saffron-wash px-2 py-0.5 text-[0.75rem] font-semibold leading-none text-saffron-deep ${className}`}
    >
      Sample
    </span>
  );
}

export function PlannedTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-ink/20 bg-white px-2 py-0.5 text-[0.75rem] font-semibold leading-none text-ink-3 ${className}`}
    >
      Planned standard
    </span>
  );
}

export function SampleFaresLabel({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const toneCls =
    tone === "light"
      ? "border-white/40 text-white/90"
      : "border-saffron-deep/60 text-saffron-deep bg-saffron-wash";
  return (
    <span
      className={`inline-flex items-center rounded-md border border-dashed px-1.5 py-0.5 text-[0.75rem] font-semibold leading-none ${toneCls} ${className}`}
    >
      Sample fares
    </span>
  );
}
