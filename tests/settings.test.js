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

test("dark mode follows the system until it is changed", () => {
  assert.equal(load(memoryStorage()).darkMode, "system");
});

test("dark mode takes only its listed values", () => {
  for (const value of CHOICES.darkMode) {
    assert.equal(set(DEFAULTS, "darkMode", value).darkMode, value);
  }
  assert.throws(() => set(DEFAULTS, "darkMode", "blue"), /Invalid value/);
  assert.equal(load(memoryStorage({ [STORAGE_KEY]: JSON.stringify({ darkMode: "blue" }) })).darkMode, "system");
});
