import assert from "node:assert/strict";
import { test } from "node:test";

test("gamma: array length holds", () => {
  assert.equal([1, 2, 3].length, 3);
});
