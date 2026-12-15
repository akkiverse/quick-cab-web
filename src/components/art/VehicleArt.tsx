import type { VehicleId } from "@/data/types";

// Side-view silhouettes, one consistent flat style. Not photos of real cars.
const BODY: Record<VehicleId, string> = {
  sedan:
    "M10 58 L13 46 C16 41 28 39 44 38 L66 27 C72 23 80 22 92 22 L128 22 C138 22 146 25 152 31 L164 39 C178 41 188 45 190 51 L190 58 Z",
  mpv: "M10 58 L12 43 C14 37 24 35 36 34 L54 21 C60 17 70 16 84 16 L150 16 C160 16 168 19 172 25 L182 37 C188 41 190 47 190 52 L190 58 Z",
  "suv-premium":
    "M10 58 L10 41 C10 35 16 32 26 31 L44 17 C48 14 54 13 62 13 L160 13 C168 13 174 16 178 21 L186 33 C189 38 190 43 190 49 L190 58 Z",
  "tempo-traveller":
    "M8 58 L8 22 C8 14 14 10 22 10 L170 10 C177 10 181 13 183 18 L191 37 C193 41 193 45 193 49 L193 58 Z",
};

const WINDOWS: Record<VehicleId, string> = {
  sedan: "M72 30 L90 26 L108 26 L108 37 L62 38 Z M114 26 L128 26 C136 26 142 29 147 34 L150 37 L114 37 Z",
  mpv: "M60 25 L80 20 L106 20 L106 33 L48 34 Z M112 20 L146 20 C154 20 160 23 164 28 L168 33 L112 33 Z",
  "suv-premium": "M50 20 L62 17 L104 17 L104 30 L38 31 Z M110 17 L156 17 C163 17 168 20 172 25 L176 30 L110 30 Z",
  "tempo-traveller":
    "M20 16 L48 16 L48 30 L20 30 Z M54 16 L82 16 L82 30 L54 30 Z M88 16 L116 16 L116 30 L88 30 Z M122 16 L150 16 L150 30 L122 30 Z M156 16 L172 16 C176 16 178 18 180 22 L184 30 L156 30 Z",
};

const WHEELS: Record<VehicleId, [number, number]> = {
  sedan: [50, 152],
  mpv: [50, 154],
  "suv-premium": [48, 156],
  "tempo-traveller": [42, 162],
};

export function VehicleArt({ id, className = "" }: { id: VehicleId; className?: string }) {
  const [w1, w2] = WHEELS[id];
  return (
    <svg viewBox="0 0 200 76" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="70" rx="92" ry="4" fill="#0F172A" opacity="0.08" />
      <path d={BODY[id]} fill="#0F172A" />
      <path d={WINDOWS[id]} fill="#CBD5E1" />
      <path d="M12 50 L188 50" stroke="#D97706" strokeWidth="2" opacity="0.9" />
      {[w1, w2].map((x) => (
        <g key={x}>
          <circle cx={x} cy="60" r="11" fill="#0F172A" stroke="#F8FAFC" strokeWidth="3" />
          <circle cx={x} cy="60" r="4" fill="#CBD5E1" />
        </g>
      ))}
    </svg>
  );
}
