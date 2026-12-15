import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Partner with us";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Founding team", title: "Partner with us", subtitle: "Car owners, drivers, guides, hotels and investors" });
}
