import test from "node:test";
import assert from "node:assert/strict";
import { namesFromCsv, namesFromLines } from "./names.js";

test("reads the name column, wherever it is", () => {
  assert.deepEqual(namesFromCsv("\uFEFFemail,Full Name\r\na@b.c,Ada\r\n\r\nd@e.f,Alan\r\n"), ["Ada", "Alan"]);
});
test("joins first and last name columns", () => {
  assert.deepEqual(namesFromCsv("First Name;Last Name\nAda;Lovelace\nPlato;"), ["Ada Lovelace", "Plato"]);
});
test("keeps quoted commas and quotes", () => {
  assert.deepEqual(namesFromCsv('"Doe, Jane",x\n"Dwayne ""Rock"" J",y'), ["Doe, Jane", 'Dwayne "Rock" J']);
});
test("a headerless file uses the first column", () => {
  assert.deepEqual(namesFromCsv("Ada,1\nAlan,2"), ["Ada", "Alan"]);
  assert.deepEqual(namesFromCsv(""), []);
});
test("typed lines keep their commas", () => {
  assert.deepEqual(namesFromLines(" Doe, Jane \n\nAda"), ["Doe, Jane", "Ada"]);
});
