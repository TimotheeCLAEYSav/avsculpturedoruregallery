import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Le statut du catalogue partagé active le badge Vendu déjà présent sur le site.
test("Plongeon is sold and keeps its exhibition information", () => {
  const source = readFileSync(new URL("../src/data/artworks.ts", import.meta.url), "utf8");
  const artwork = source.match(/\{\s*id: 7,[\s\S]*?\n  \},/)?.[0];
  assert.ok(artwork);
  assert.match(artwork, /title: "Plongeon"/);
  assert.match(artwork, /status: "sold"/);
  assert.match(artwork, /exhibitions: ARTY_SANAT/);
});
