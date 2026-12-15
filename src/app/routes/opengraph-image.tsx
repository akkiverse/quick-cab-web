import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Routes from Deoghar";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Routes", title: "Routes from Deoghar", subtitle: "Airport, station and outstation cabs with fixed fares" });
}
