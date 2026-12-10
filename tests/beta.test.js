import assert from "node:assert/strict";
import { test } from "node:test";

test("beta: string concatenation holds", () => {
  assert.equal("be" + "ta", "beta");
});
