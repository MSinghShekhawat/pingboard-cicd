import test from "node:test";
import assert from "node:assert/strict";
import { formatNote } from "./utils.js";

test("trims whitespace from notes", () => {
  assert.equal(formatNote("  hello CI/CD  "), "hello CI/CD");
});

test("throws on empty note", () => {
  assert.throws(() => formatNote("   "), /Note cannot be empty/);
});