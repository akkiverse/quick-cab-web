import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

// Prototype: disallow everything. Live: allow crawling only on the production deployment.
export function buildRobots(mode = siteConfig.mode, vercelEnv = process.env.VERCEL_ENV): MetadataRoute.Robots {
  const allow = mode === "live" && vercelEnv === "production";
  if (!allow) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}

export default function robots(): MetadataRoute.Robots {
  return buildRobots();
}
