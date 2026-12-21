import assert from "node:assert/strict";
import test from "node:test";
import { parseInline } from "../lib/inline";
import { guideSlugs } from "./guide-slugs";
import { allGuides, fillPrices, guideBySlug, guidePrice, guideSlug, type GuideCopy } from "./guides";
import { guidePath, pathFor } from "./routes";
import { routeIds, type RouteId } from "./types";

function texts(copy: GuideCopy) {
  return copy.blocks.flatMap((block) => {
    if (block.type === "table") return [...block.head, ...block.rows.flat()];
    if (block.type === "ul" || block.type === "ol") return block.items;
    return [block.text];
  });
}

test("guide prices come from pricing.ts", () => {
  assert.equal(guidePrice("site", "ro"), "3.900 lei");
  assert.equal(guidePrice("site", "en"), "790 EUR");
  assert.equal(guidePrice("care", "ro"), "299 lei pe lună");
  assert.equal(fillPrices("de la {price:store}", "ro"), "de la 8.900 lei");
  assert.throws(() => guidePrice("custom", "ro"));
});

test("inline markup splits bold text and links", () => {
  assert.deepEqual(parseInline("Vezi **prețul** și [oferta](route:pricing)."), [
    { kind: "text", text: "Vezi " },
    { kind: "strong", text: "prețul" },
    { kind: "text", text: " și " },
    { kind: "link", text: "oferta", route: "pricing" },
    { kind: "text", text: "." },
  ]);
  assert.deepEqual(parseInline("[x](https://example.com)"), [{ kind: "link", text: "x", href: "https://example.com" }]);
});

test("every guide has both languages, valid links, prices and SEO lengths", () => {
  const guides = allGuides();
  assert.equal(guides.length, guideSlugs.length);

  for (const guide of guides) {
    for (const locale of ["en", "ro"] as const) {
      const copy = guide[locale];
      const slug = guideSlugs.find((item) => item.id === guide.id)?.[locale];
      assert.ok(slug && /^[a-z0-9-]+$/.test(slug), `${guide.id} ${locale} slug`);
      assert.equal(guideBySlug(slug, locale)?.id, guide.id);

      // The layout adds " | Sienaworks" (13 characters) to the title.
      assert.ok(`${copy.seoTitle} | Sienaworks`.length <= 65, `${guide.id} ${locale} title too long`);
      assert.ok(fillPrices(copy.seoDescription, locale).length <= 155, `${guide.id} ${locale} description too long`);

      const ids = copy.blocks.flatMap((block) => (block.type === "h2" ? [block.id] : []));
      assert.equal(new Set(ids).size, ids.length, `${guide.id} ${locale} heading ids repeat`);

      for (const text of texts(copy)) {
        const filled = fillPrices(text, locale);
        assert.equal(filled.includes("{price:"), false);
        for (const part of parseInline(filled)) {
          if (part.kind === "link" && part.route) {
            assert.ok(routeIds.includes(part.route as RouteId), `unknown route ${part.route}`);
          }
          if (part.kind === "link" && part.href?.startsWith("/")) {
            const known = [
              ...routeIds.map((id) => pathFor(id, locale)),
              ...guides.map((item) => guidePath(guideSlug(item, locale), locale)),
            ];
            assert.ok(known.includes(part.href), `${guide.id} ${locale} links to unknown page ${part.href}`);
          }
        }
      }
    }
  }
});
