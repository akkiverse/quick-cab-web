"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { MessagePreview } from "@/components/ui/MessagePreview";
import { buildPartnerMessage } from "@/lib/whatsapp";

export function PartnerInterestButton({ label, interestLabel, fields }: { label: string; interestLabel: string; fields: string[] }) {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <>
      <button
        type="button"
        className="btn btn-wa"
        onClick={() =>
          setMessage(buildPartnerMessage(interestLabel, fields, { pageUrl: `${window.location.origin}${window.location.pathname}` }))
        }
      >
        <MessageCircle size={18} aria-hidden="true" />
        {label}
      </button>
      <Dialog open={message !== null} onClose={() => setMessage(null)} title="Express interest (demo)">
        {message ? (
          <MessagePreview
            message={message}
            note="Fill in the blank lines in WhatsApp before sending. We reply personally to every partner enquiry."
          />
        ) : null}
      </Dialog>
    </>
  );
}
