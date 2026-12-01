import assert from "node:assert/strict";
import { test } from "node:test";
import { CHOICES, DEFAULTS, STORAGE_KEY, load, save, set } from "../settings.js";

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

test("appearance follows the system by default", () => {
  assert.equal(load(memoryStorage()).appearance, "system");
});

test("a chosen appearance comes back after a reload", () => {
  const storage = memoryStorage();
  save(storage, set(load(storage), "appearance", "dark"));
  assert.equal(load(storage).appearance, "dark");
});

test("appearance only takes one of its choices", () => {
  assert.deepEqual(CHOICES.appearance, ["system", "light", "dark"]);
  assert.throws(() => set(DEFAULTS, "appearance", "sepia"), /Not a choice/);
  assert.throws(() => set(DEFAULTS, "appearance", true), /Wrong type/);
  assert.equal(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ appearance: "sepia" }) })).appearance, "system");
});
