import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Plongeon reste vendu, mais sa mention de lieu d'exposition est retirée.
test("Plongeon is sold and has no exhibition badge", () => {
  const source = readFileSync(new URL("../src/data/artworks.ts", import.meta.url), "utf8");
  const artwork = source.match(/\{\s*id: 7,[\s\S]*?\n  \},/)?.[0];
  assert.ok(artwork);
  assert.match(artwork, /title: "Plongeon"/);
  assert.match(artwork, /status: "sold"/);
  assert.doesNotMatch(artwork, /exhibitions:/);
});

// Toutes les autres cartes associées affichent uniquement la ville.
test("Exhibition cards display only the city", () => {
  const source = readFileSync(new URL("../src/components/ExhibitionBadge.tsx", import.meta.url), "utf8");
  assert.match(source, /<span className="whitespace-nowrap">\{first\.city\}<\/span>/);
  assert.doesNotMatch(source, /Exposée · \{first\.city\}/);
});
