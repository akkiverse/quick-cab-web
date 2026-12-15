"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Announcement } from "@/data/types";
import { activeAnnouncement, todayInIndia } from "@/lib/announcements";

const subscribeNoop = () => () => {};

export function AnnouncementBarClient({
  list,
  buildDay,
  initialId,
}: {
  list: Announcement[];
  buildDay: string;
  initialId: string | null;
}) {
  const today = useSyncExternalStore(subscribeNoop, todayInIndia, () => buildDay);
  const a = today === buildDay ? list.find((x) => x.id === initialId) ?? null : activeAnnouncement(list, today);
  if (!a) return null;
  return (
    <div className="bg-ink-2 text-white" data-announcement={a.id}>
      <p className="container-page py-2 text-center text-[0.875rem] leading-snug">
        <span>{a.text}</span>{" "}
        {a.href ? (
          <Link href={a.href} className="font-semibold text-[#FBBF24] underline underline-offset-2 hover:no-underline">
            See details
          </Link>
        ) : null}
      </p>
    </div>
  );
}
