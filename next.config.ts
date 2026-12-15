import type { NextConfig } from "next";
import { siteConfig } from "./src/data/siteConfig";

// Cache Components is off on purpose: this is a fully static site, so every page is
// pre-rendered at build time with generateStaticParams and unknown slugs 404
// (dynamicParams = false). See docs/DECISIONS.md.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    if (siteConfig.mode !== "prototype") return [];
    // Belt and braces: block indexing of every response, including images.
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
