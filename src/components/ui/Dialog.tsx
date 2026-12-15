"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

// Native <dialog> wrapper: focus trapping, Esc to close and a backdrop for free.
export function Dialog({
  open,
  onClose,
  title,
  children,
  variant = "dialog",
  labelledBy,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  variant?: "dialog" | "sheet";
  labelledBy?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const headingId = labelledBy ?? `dlg-${title.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <dialog
      ref={ref}
      className={variant === "sheet" ? "qcs-sheet" : "qcs-dialog"}
      aria-labelledby={headingId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <h2 id={headingId} className="font-display text-[1.45rem] leading-tight">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 -mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-muted hover:bg-line/60 hover:text-ink"
          aria-label="Close"
        >
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="px-5 py-4">{children}</div>
    </dialog>
  );
}
