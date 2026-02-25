import test from "node:test";
import assert from "node:assert/strict";

test("math sanity", () => {
  assert.equal(1000 + 250, 1250);
});
