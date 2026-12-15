import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { routes } from "@/data/routes";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";
import {
  breadcrumbSchema,
  businessSchemasForPage,
  localBusinessSchema,
  routeServiceSchema,
  serializeJsonLd,
  taxiServiceSchema,
  tourServiceSchema,
} from "@/lib/schema";

const parse = (o: Record<string, unknown>) => JSON.parse(serializeJsonLd(o)) as Record<string, unknown>;

describe("JSON-LD builders", () => {
  it("builds a LocalBusiness with a stable @id", () => {
    const s = parse(localBusinessSchema());
    expect(s["@context"]).toBe("https://schema.org");
    expect(s["@type"]).toBe("LocalBusiness");
    expect(s["@id"]).toBe(`${siteConfig.siteUrl}/#business`);
    expect(s.name).toBe(siteConfig.brandName);
    expect(s.address).toBeTruthy();
  });

  it("links TaxiService and Service nodes to the business", () => {
    const id = `${siteConfig.siteUrl}/#business`;
    expect((parse(taxiServiceSchema()).provider as { "@id": string })["@id"]).toBe(id);
    for (const r of routes) {
      const s = parse(routeServiceSchema(r));
      expect(s["@type"]).toBe("TaxiService");
      expect((s.provider as { "@id": string })["@id"]).toBe(id);
      expect(s.url).toContain(`/routes/${r.slug}`);
    }
    for (const t of tours) expect(parse(tourServiceSchema(t))["@type"]).toBe("Service");
  });

  it("never offers prices in prototype mode", () => {
    if (siteConfig.mode !== "prototype") return;
    for (const r of routes) expect(routeServiceSchema(r).offers).toBeUndefined();
    for (const t of tours) expect(tourServiceSchema(t).offers).toBeUndefined();
  });

  it("numbers breadcrumbs from 1", () => {
    const s = parse(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Routes", path: "/routes" }]));
    const items = s.itemListElement as { position: number; item: string }[];
    expect(items.map((i) => i.position)).toEqual([1, 2]);
    expect(items[1]!.item).toBe(`${siteConfig.siteUrl}/routes`);
  });

  it("escapes < so JSON-LD cannot close the script tag", () => {
    expect(serializeJsonLd({ name: "</script>" })).not.toContain("</script>");
  });

  it("switches business schema off in prototype mode", () => {
    if (siteConfig.mode === "prototype") expect(businessSchemasForPage("home")).toEqual([]);
  });

  it("contains no AggregateRating or Review schema", () => {
    const outputs = [
      localBusinessSchema(),
      taxiServiceSchema(),
      ...routes.map(routeServiceSchema),
      ...tours.map(tourServiceSchema),
    ].map((o) => JSON.stringify(o));
    for (const o of outputs) {
      expect(o).not.toContain("AggregateRating");
      expect(o).not.toMatch(/"@type":"Review"/);
    }
    const source = readFileSync("src/lib/schema.ts", "utf8").replace(/\/\/.*$/gm, "");
    expect(source).not.toContain("AggregateRating");
  });
});
