import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Safe, chauffeur-driven cabs in Deoghar";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ title: "Safe, chauffeur-driven cabs in Deoghar", subtitle: "Airport and station pickups, darshan and pilgrim circuits" });
}
