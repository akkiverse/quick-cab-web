import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Where we drive";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Locations", title: "Where we drive", subtitle: "One base in Deoghar, trips across Jharkhand and Bihar" });
}
