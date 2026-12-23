import test from "node:test";
import assert from "node:assert/strict";
import { planJobs } from "./jobs.js";

const [a, b] = [{ name: "Gold" }, { name: "Gold" }];
const input = { templates: [a, b], names: ["Ada", "Ada", "Alan"], template: b, name: "Ada" };
const paths = (mode) => planJobs(mode, input).map((job) => job.path);

test("by name", () => assert.deepEqual(paths("name"), ["Ada - Gold", "Ada - Gold (2)"]));
test("by template", () => assert.deepEqual(paths("template"), ["Ada", "Ada (2)", "Alan"]));
test("full batch keeps every file", () => {
  assert.equal(new Set(paths("batch")).size, 6);
  assert.equal(paths("batch")[3], "Gold (2)/Ada");
});
