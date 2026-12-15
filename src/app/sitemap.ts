import type { MetadataRoute } from "next";
import { sitemapForMode } from "@/lib/sitemap";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapForMode();
}
