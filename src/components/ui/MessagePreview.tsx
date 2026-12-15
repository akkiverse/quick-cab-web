"use client";

import { Check, Copy, MessageCircle } from "lucide-react";
import { useState } from "react";
import { copyText } from "@/lib/clipboard";
import { activeWhatsappNumber, buildWhatsappUrl } from "@/lib/whatsapp";

// Shows a ready WhatsApp message with "Open in WhatsApp (demo)" (only when the owner's
// demo number is set) and "Copy details". Used by booking and partner flows.
export function MessagePreview({
  message,
  openLabel = "Open in WhatsApp (demo)",
  copyLabel = "Copy details",
  note,
}: {
  message: string;
  openLabel?: string;
  copyLabel?: string;
  note?: string;
}) {
  const [copied, setCopied] = useState(false);
  const number = activeWhatsappNumber();
  const href = number ? buildWhatsappUrl(number, message) : null;

  return (
    <div>
      <pre
        className="max-h-[42dvh] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-paper p-4 font-sans text-[0.9375rem] leading-relaxed text-ink"
        data-testid="message-preview"
      >
        {message}
      </pre>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa flex-1"
            onClick={(e) => {
              // Open in a new tab; fall back to the same tab if pop-ups are blocked.
              e.preventDefault();
              const w = window.open(href, "_blank");
              if (w) w.opener = null;
              else window.location.href = href;
            }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            {openLabel}
          </a>
        ) : null}
        <button
          type="button"
          className={`btn flex-1 ${href ? "btn-outline" : "btn-ink"}`}
          onClick={async () => {
            const ok = await copyText(message);
            setCopied(ok);
            if (ok) window.setTimeout(() => setCopied(false), 2500);
          }}
        >
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {copied ? "Copied" : copyLabel}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? "Details copied to clipboard" : ""}
      </p>
      {!href ? (
        <p className="mt-3 text-[0.9375rem] text-muted">
          WhatsApp sending opens at launch. In this preview you can copy the message.
        </p>
      ) : null}
      {note ? <p className="mt-3 rounded-lg bg-saffron-wash px-3 py-2.5 text-[0.9375rem] text-ink-3">{note}</p> : null}
    </div>
  );
}
