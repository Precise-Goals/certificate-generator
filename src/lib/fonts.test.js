import test from "node:test";
import assert from "node:assert/strict";
import { closestVariant, fontByFamily, fonts } from "./fonts.js";

test("the catalogue is complete and usable", () => {
  assert.ok(fonts.length > 1500);
  assert.ok(fonts.every((f) => f.upright.length + f.italic.length > 0));
});
test("only offers styles the family has", () => {
  assert.deepEqual(closestVariant(fontByFamily.get("Alex Brush"), 900, true), { weight: 400, italic: false });
  assert.deepEqual(closestVariant(fontByFamily.get("Molle"), 400, false), { weight: 400, italic: true });
});
