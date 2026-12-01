import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULTS, STORAGE_KEY, load, resolveAppearance, save, set } from "../settings.js";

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
  assert.equal(DEFAULTS.appearance, "system");
  assert.equal(load(memoryStorage()).appearance, "system");
});

test("appearance takes only its choices, from settings or storage", () => {
  assert.equal(set(DEFAULTS, "appearance", "dark").appearance, "dark");
  assert.throws(() => set(DEFAULTS, "appearance", "purple"), /Invalid value/);
  assert.equal(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ appearance: "purple" }) })).appearance, "system");
});

test("system appearance resolves to the operating system's preference", () => {
  assert.equal(resolveAppearance("system", true), "dark");
  assert.equal(resolveAppearance("system", false), "light");
});

test("an explicit appearance ignores the operating system's preference", () => {
  assert.equal(resolveAppearance("light", true), "light");
  assert.equal(resolveAppearance("dark", false), "dark");
});
