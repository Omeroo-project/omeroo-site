import assert from "node:assert/strict";
import test from "node:test";
import { AREA_GUIDES, GUIDE_PLACE_FALLBACK } from "../src/data/areaGuides";
import { buildPlacePage } from "../api/_lib/places";

test("every guide fallback points at a page that exists, and guide paths are real area/guide paths", () => {
  for (const [guide, { place }] of Object.entries(GUIDE_PLACE_FALLBACK)) {
    assert.ok(guide.startsWith("/blog/"), guide);
    assert.ok(buildPlacePage([], place), `no place page for ${place}`);
  }
});

test("guides with a stays link name a place slug the block can use", () => {
  for (const g of AREA_GUIDES.filter((x) => x.stays)) {
    assert.match(g.stays!, /^\/[a-z-]+\/stays$/);
  }
});
