import assert from "node:assert/strict";
import { test } from "node:test";
import { estimate } from "../roof.js";

const base = { length: 10, width: 8, overhang: 0, pitch: 0, wastePercent: 0, pricePerM2: 10 };

test("a flat roof's area is its footprint", () => {
  const r = estimate(base);
  assert.ok(Math.abs(r.area - 80) < 1e-9);
  assert.ok(Math.abs(r.cost - 800) < 1e-9);
});

test("a 45° pitch scales the area by √2 and waste adds material", () => {
  const r = estimate({ ...base, pitch: 45, wastePercent: 10 });
  assert.ok(Math.abs(r.area - 80 * Math.SQRT2) < 1e-9);
  assert.ok(Math.abs(r.materialArea - r.area * 1.1) < 1e-9);
  assert.ok(Math.abs(r.ridgeHeight - 4) < 1e-9);
});

test("bad input is refused", () => {
  assert.throws(() => estimate({ ...base, length: 0 }), /Invalid/);
  assert.throws(() => estimate({ ...base, pitch: 85 }), /Invalid/);
  assert.throws(() => estimate({ ...base, width: NaN }), /Invalid/);
});
