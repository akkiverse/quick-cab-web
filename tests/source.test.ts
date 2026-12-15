import { describe, expect, it } from "vitest";
import { siteConfig } from "@/data/siteConfig";
import { allPagePaths } from "@/lib/links";
import { read, walk } from "./helpers";

// Static checks over the source code.

const srcFiles = walk("src", [".ts", ".tsx", ".css"]);
const outsideData = srcFiles.filter((f) => !f.startsWith("src/data/") && !f.startsWith("src\\data\\"));

describe("no hard-coded business details outside src/data", () => {
  const brandWords = siteConfig.brandName.split(" ");
  const brandPattern = new RegExp(brandWords.slice(0, 2).join("\\s*"), "i"); // e.g. /Quick\s*Cab/i

  it("keeps the brand name in src/data only", () => {
    const offenders = outsideData.filter((f) => brandPattern.test(read(f)));
    expect(offenders).toEqual([]);
  });

  it("has no phone or WhatsApp numbers outside src/data", () => {
    const patterns = [/wa\.me\/\d/, /tel:\+?\d/, /\+91[\s-]?\d/, /(?<![\d-])[6-9]\d{9}(?!\d)/, /\b91[6-9]\d{9}\b/];
    const offenders = outsideData.filter((f) => patterns.some((p) => p.test(read(f)))).map((f) => f);
    expect(offenders).toEqual([]);
  });
});

describe("internal links in source", () => {
  const known = new Set(allPagePaths());
  const strip = (h: string) => h.split(/[?#]/)[0]!.replace(/\/$/, "") || "/";

  it("points every literal href at a real page", () => {
    const bad: string[] = [];
    for (const f of srcFiles.filter((p) => p.endsWith(".tsx") || p.endsWith(".ts"))) {
      const text = read(f);
      for (const m of text.matchAll(/href(?:=|:\s*)["'`](\/[^"'`$]*)["'`]/g)) {
        const path = strip(m[1]!);
        if (path.startsWith("/#")) continue;
        if (!known.has(path)) bad.push(`${f}: ${m[1]}`);
      }
    }
    expect(bad).toEqual([]);
  });
});

describe("prototype safeguards in source", () => {
  it("renders the prototype banner from the root layout", () => {
    const layout = read("src/app/layout.tsx");
    expect(layout).toContain("<PrototypeBanner />");
  });

  it("has no AggregateRating or Review schema anywhere", () => {
    const offenders = srcFiles.filter((f) => /AggregateRating|"@type":\s*"Review"/.test(read(f).replace(/\/\/.*$/gm, "")));
    expect(offenders).toEqual([]);
  });
});
