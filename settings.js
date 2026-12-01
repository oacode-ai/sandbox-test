// Kite's settings: their defaults, and how they're read from and written to storage.
// Pure functions over a Storage-like object (getItem/setItem), so they run in the browser and in tests.

export const STORAGE_KEY = "kite.settings";

export const DEFAULTS = Object.freeze({
  pushNotifications: true,
  emailDigest: false,
  weeklySummary: true,
  spellCheck: true,
  autoSave: true,
  darkMode: "system",
});

/** The settings that take one of a fixed list of values, rather than being on or off. */
export const CHOICES = Object.freeze({
  darkMode: Object.freeze(["system", "light", "dark"]),
});

function isValid(key, value) {
  if (typeof value !== typeof DEFAULTS[key]) return false;
  return !(key in CHOICES) || CHOICES[key].includes(value);
}

/** The saved settings, each falling back to its default when missing, of the wrong type or value, or unreadable. */
export function load(storage) {
  let saved = {};
  try {
    saved = JSON.parse(storage.getItem(STORAGE_KEY) ?? "{}") ?? {};
  } catch {
    saved = {};
  }
  return Object.fromEntries(
    Object.entries(DEFAULTS).map(([key, fallback]) => [key, isValid(key, saved[key]) ? saved[key] : fallback]),
  );
}

export function save(storage, settings) {
  storage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

/** A copy of the settings with one changed. Unknown keys and values of the wrong type or choice are refused. */
export function set(settings, key, value) {
  if (!(key in DEFAULTS)) throw new Error(`Unknown setting: ${key}`);
  if (typeof value !== typeof DEFAULTS[key]) throw new Error(`Wrong type for ${key}`);
  if (!isValid(key, value)) throw new Error(`Invalid value for ${key}: ${value}`);
  return { ...settings, [key]: value };
}
