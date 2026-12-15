import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "About this prototype";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOg({ kicker: "Preview", title: "About this prototype", subtitle: "What is real, what is sample, what comes next" });
}
