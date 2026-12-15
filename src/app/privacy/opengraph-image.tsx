import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Privacy";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Privacy", title: "Privacy", subtitle: "Nothing about you is stored on a server" });
}
