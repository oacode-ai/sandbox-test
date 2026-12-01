import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULTS, STORAGE_KEY, load, save, set } from "../settings.js";

// A stand-in for window.localStorage.
const memoryStorage = (initial = {}) => {
  const items = new Map(Object.entries(initial));
  return { getItem: (key) => items.get(key) ?? null, setItem: (key, value) => items.set(key, String(value)) };
};

test("a first visit gets the defaults", () => {
  assert.deepEqual(load(memoryStorage()), DEFAULTS);
});

test("a saved setting comes back after a reload", () => {
  const storage = memoryStorage();
  save(storage, set(load(storage), "emailDigest", true));
  assert.equal(load(storage).emailDigest, true);
});

test("unreadable or mistyped saved values fall back to their defaults", () => {
  assert.deepEqual(load(memoryStorage({ [STORAGE_KEY]: "not json" })), DEFAULTS);
  assert.equal(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ autoSave: "yes" }) })).autoSave, DEFAULTS.autoSave);
});

test("unknown settings and wrong types are refused", () => {
  assert.throws(() => set(DEFAULTS, "nope", true), /Unknown setting/);
  assert.throws(() => set(DEFAULTS, "autoSave", "yes"), /Wrong type/);
});

test("appearance follows the system by default and accepts only its choices", () => {
  assert.equal(DEFAULTS.appearance, "system");
  assert.equal(set(DEFAULTS, "appearance", "dark").appearance, "dark");
  assert.equal(set(DEFAULTS, "appearance", "light").appearance, "light");
  assert.throws(() => set(DEFAULTS, "appearance", "purple"), /Wrong type/);
  assert.throws(() => set(DEFAULTS, "appearance", true), /Wrong type/);
  assert.equal(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ appearance: "purple" }) })).appearance, "system");
  const storage = memoryStorage();
  save(storage, set(load(storage), "appearance", "dark"));
  assert.equal(load(storage).appearance, "dark");
});
