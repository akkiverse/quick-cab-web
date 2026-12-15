import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { absoluteUrl } from "./links";

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;

/** Robots directives. Prototype mode blocks everything; live mode follows `indexable`. */
export function robotsFor(indexable: boolean): NonNullable<Metadata["robots"]> {
  const index = siteConfig.mode === "live" && indexable;
  return {
    index,
    follow: index,
    googleBot: { index, follow: index },
  };
}

/** Adds the brand to the title only when the result stays within 60 characters. */
export function fullTitle(title: string): string {
  const withBrand = `${title} | ${siteConfig.brandName}`;
  return withBrand.length <= TITLE_MAX ? withBrand : title;
}

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  indexable?: boolean;
}): Metadata {
  const title = fullTitle(opts.title);
  const url = absoluteUrl(opts.path);
  return {
    title: { absolute: title },
    description: opts.description,
    alternates: { canonical: url },
    robots: robotsFor(opts.indexable ?? false),
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: siteConfig.brandName,
      title,
      description: opts.description,
    },
    twitter: { card: "summary_large_image", title, description: opts.description },
  };
}
