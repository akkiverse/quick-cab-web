import {
  HERO_ROUTE,
  HILLS_FAR,
  HILLS_NEAR,
  STAR_POINTS,
  TEMPLE_AMALAKA,
  TEMPLE_BODY,
  TEMPLE_KALASH,
  TEMPLE_MANDAPA,
  TEMPLE_PANCHSHUL,
  TEMPLE_TIERS,
} from "./paths";

// Signature illustration: night-to-dawn sky over Trikut's hills, the shikhara of
// Baba Baidyanath Dham with its panchashul, and a saffron route line that draws
// itself from the airport side to the temple (the page's one motion moment).
export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 360"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="dawn" cx="0.42" cy="1" r="0.75">
          <stop offset="0" stopColor="#D97706" stopOpacity="0.32" />
          <stop offset="0.45" stopColor="#D97706" stopOpacity="0.08" />
          <stop offset="1" stopColor="#D97706" stopOpacity="0" />
        </radialGradient>
        <mask id="route-mask">
          <path d={HERO_ROUTE} pathLength={1} className="route-reveal" stroke="#fff" strokeWidth="14" fill="none" />
        </mask>
      </defs>
      <rect x="0" y="0" width="1440" height="360" fill="url(#dawn)" />
      {STAR_POINTS.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity="0.5" />
      ))}
      <path d={HILLS_FAR} fill="#1B2A47" />
      <g transform="translate(520 52) scale(0.95)" fill="#0B1324">
        <path d={TEMPLE_MANDAPA} />
        <path d={TEMPLE_BODY} />
        <ellipse {...TEMPLE_AMALAKA} />
        <path d={TEMPLE_KALASH} />
        <path d={TEMPLE_PANCHSHUL} stroke="#0B1324" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d={TEMPLE_TIERS} stroke="#1B2A47" strokeWidth="2" fill="none" />
      </g>
      <path d={HILLS_NEAR} fill="#142039" />
      <g mask="url(#route-mask)">
        <path d={HERO_ROUTE} className="route-dash" />
      </g>
      <g className="route-marker-end">
        <circle cx="634" cy="54" r="11" fill="none" stroke="#D97706" strokeWidth="2.5" />
        <circle cx="634" cy="54" r="4" fill="#D97706" />
      </g>
    </svg>
  );
}
