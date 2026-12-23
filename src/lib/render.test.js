import test from "node:test";
import assert from "node:assert/strict";
import { fitScale } from "./render.js";

test("short names keep their size", () => assert.equal(fitScale(100, 1000, 0.5, "center"), 1));
test("long names shrink to the room they have", () => {
  assert.ok(Math.abs(fitScale(1840, 1000, 0.5, "center") - 0.5) < 1e-9);
  assert.ok(Math.abs(fitScale(920, 1000, 0.5, "left") - 0.5) < 1e-9);
});
test("text at the very edge stays visible", () => assert.equal(fitScale(500, 1000, 0, "center"), 0.2));
