import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Our fleet";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Fleet", title: "Our fleet", subtitle: "Sedan, MPV, Premium SUV and 12-seat Tempo Traveller" });
}
