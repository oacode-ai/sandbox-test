// Kite's settings: their defaults, and how they're read from and written to storage.
// Pure functions over a Storage-like object (getItem/setItem), so they run in the browser and in tests.

export const STORAGE_KEY = "kite.settings";

export const DEFAULTS = Object.freeze({
  appearance: "system",
  pushNotifications: true,
  emailDigest: false,
  weeklySummary: true,
  spellCheck: true,
  autoSave: true,
});

/** The only values some settings take. A setting not listed here takes any value of its type. */
export const CHOICES = Object.freeze({
  appearance: Object.freeze(["system", "light", "dark"]),
});

const isValid = (key, value) =>
  typeof value === typeof DEFAULTS[key] && (!(key in CHOICES) || CHOICES[key].includes(value));

/** The saved settings, each falling back to its default when missing, of the wrong type, or unreadable. */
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

/** A copy of the settings with one changed. Unknown keys and values that are wrong or not a choice are refused. */
export function set(settings, key, value) {
  if (!(key in DEFAULTS)) throw new Error(`Unknown setting: ${key}`);
  if (typeof value !== typeof DEFAULTS[key]) throw new Error(`Wrong type for ${key}`);
  if (!isValid(key, value)) throw new Error(`Invalid value for ${key}`);
  return { ...settings, [key]: value };
}

/** The page's actual appearance, "light" or "dark": "system" follows the operating system's preference. */
export function resolveAppearance(appearance, systemPrefersDark) {
  if (appearance === "system") return systemPrefersDark ? "dark" : "light";
  return appearance === "dark" ? "dark" : "light";
}
