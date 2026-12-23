import test from "node:test";
import assert from "node:assert/strict";
import { planJobs } from "./jobs.js";

const [a, b] = [{ name: "Gold" }, { name: "Gold" }];
const paths = (...input) => planJobs(...input).map((job) => job.path);

test("one certificate", () => assert.deepEqual(paths([a], ["Ada"]), ["Ada"]));
test("by name", () => assert.deepEqual(paths([a, b], ["Ada"]), ["Ada - Gold", "Ada - Gold (2)"]));
test("by template", () => assert.deepEqual(paths([b], ["Ada", "Ada", "Alan"]), ["Ada", "Ada (2)", "Alan"]));
test("full batch keeps every file", () => {
  const all = paths([a, b], ["Ada", "Ada", "Alan"]);
  assert.equal(new Set(all).size, 6);
  assert.equal(all[3], "Gold (2)/Ada");
});
