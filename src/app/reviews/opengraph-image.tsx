import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Traveller reviews";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Reviews", title: "Traveller reviews", subtitle: "And how every review will be handled at launch" });
}
