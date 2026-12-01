import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULTS, STORAGE_KEY, THEMES, load, save, set } from "../settings.js";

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

test("the theme follows the system by default and only accepts known themes", () => {
  assert.equal(load(memoryStorage()).theme, "system");
  assert.deepEqual([...THEMES], ["system", "light", "dark"]);
  assert.equal(set(DEFAULTS, "theme", "dark").theme, "dark");
  assert.throws(() => set(DEFAULTS, "theme", "sepia"), /Wrong type/);
  assert.equal(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ theme: "sepia" }) })).theme, "system");
});
