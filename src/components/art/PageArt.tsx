import { TEMPLE_AMALAKA, TEMPLE_BODY, TEMPLE_KALASH, TEMPLE_PANCHSHUL } from "./paths";

// Quiet header strip for inner pages: hills, a small temple and a static route line.
export function PageArt({ className = "", showTemple = true }: { className?: string; showTemple?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 1440 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <path
        d="M0 140 L0 92 C140 80 260 64 380 70 C470 74 520 52 600 44 C680 52 720 70 820 74 C960 80 1080 60 1200 66 C1300 70 1380 84 1440 88 L1440 140 Z"
        fill="#1B2A47"
      />
      {showTemple ? (
        <g transform="translate(1160 24) scale(0.36)" fill="#0B1324">
          <path d={TEMPLE_BODY} />
          <ellipse {...TEMPLE_AMALAKA} />
          <path d={TEMPLE_KALASH} />
          <path d={TEMPLE_PANCHSHUL} stroke="#0B1324" strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>
      ) : null}
      <path d="M0 132 C160 126 300 118 460 112 C640 104 820 110 980 98 C1060 92 1120 72 1203 34" className="route-dash" />
      <path d="M0 140 L0 120 C200 110 420 118 640 124 C860 130 1100 116 1440 112 L1440 140 Z" fill="#142039" />
    </svg>
  );
}
