import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "Contact us";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Contact", title: "Contact us", subtitle: "Book on WhatsApp in one message" });
}
