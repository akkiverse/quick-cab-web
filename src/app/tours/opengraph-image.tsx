import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Tours and packages";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Tours", title: "Tours and packages", subtitle: "Darshan, twin temples and the Bodh Gaya circuit" });
}
