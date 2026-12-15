import { siteConfig } from "@/data/siteConfig";

// The only logo component. Renaming the business = change siteConfig.brandName
// (and swap this glyph if the new brand has its own mark).
export function Wordmark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "light" ? "text-white" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="shrink-0">
        <circle cx="6" cy="23" r="3.2" fill="#D97706" />
        <path d="M8.5 21 C13 18 15 13 19 10" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="0.5 4.2" fill="none" />
        <circle cx="23" cy="7.5" r="4.6" fill="none" stroke={tone === "light" ? "#fff" : "#0F172A"} strokeWidth="2.2" />
        <circle cx="23" cy="7.5" r="1.6" fill={tone === "light" ? "#fff" : "#0F172A"} />
      </svg>
      <span className={`font-display text-[1.3rem] leading-none tracking-tight ${text}`}>{siteConfig.brandName}</span>
    </span>
  );
}
