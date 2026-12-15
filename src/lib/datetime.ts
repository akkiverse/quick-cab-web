const pad = (n: number) => String(n).padStart(2, "0");

export function toLocalIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayLocalIso(): string {
  return toLocalIsoDate(new Date());
}

/** Next full hour plus two hours, e.g. 10:20 → 13:00. Rolls into tomorrow if needed. */
export function defaultTripDateTime(now: Date = new Date()): { date: string; time: string } {
  const d = new Date(now.getTime());
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() + 3);
  return { date: toLocalIsoDate(d), time: `${pad(d.getHours())}:00` };
}
