import test from "node:test";
import assert from "node:assert/strict";
import { safeFilename, uniqueNamer } from "./filenames.js";

test("keeps non-Latin names and removes illegal characters", () => {
  assert.equal(safeFilename("सार्थक पाटिल"), "सार्थक पाटिल");
  assert.equal(safeFilename("a/b:c."), "a_b_c");
  assert.equal(safeFilename("..."), "certificate");
});
test("repeats never collide", () => {
  const unique = uniqueNamer();
  assert.deepEqual(["Ada", "ada", "Ada (2)", "Ada"].map(unique), ["Ada", "ada (2)", "Ada (2) (2)", "Ada (3)"]);
});
