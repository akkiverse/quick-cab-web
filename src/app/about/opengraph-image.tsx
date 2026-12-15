import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Why Deoghar, why trust first";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "About", title: "Why Deoghar, why trust first", subtitle: "Verified drivers, fixed fares, honest advice" });
}
