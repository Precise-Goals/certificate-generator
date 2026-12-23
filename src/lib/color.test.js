import test from "node:test";
import assert from "node:assert/strict";
import { hexToHsv, hsvToHex, mainColors, parseHex } from "./color.js";

test("hex survives a round trip", () => {
  for (const hex of ["#000000", "#ffffff", "#7a1f2b", "#0f4c5c", "#c9a227", "#00ff01", "#ff00fe"]) assert.equal(hsvToHex(hexToHsv(hex)), hex);
});
test("reads the ways people type hex", () => {
  assert.equal(parseHex(" FFF "), "#ffffff");
  assert.equal(parseHex("#7A1f2B"), "#7a1f2b");
  assert.equal(parseHex("#12"), null);
});
test("finds distinct colors, most common first, ignoring transparency", () => {
  const px = (n, ...rgba) => Array(n).fill(rgba).flat();
  assert.deepEqual(mainColors([...px(2, 255, 0, 0, 255), ...px(5, 0, 0, 0, 255), ...px(3, 4, 4, 4, 255), ...px(9, 0, 255, 0, 0)], 4), ["#020202", "#ff0000"]);
});
