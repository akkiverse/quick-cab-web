import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Booking policy";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Policy", title: "Booking policy", subtitle: "Fares, waiting, night charges and cancellation" });
}
