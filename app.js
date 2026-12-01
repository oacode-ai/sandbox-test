import { load, resolveAppearance, save, set } from "./settings.js";

let settings = load(window.localStorage);
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");

// The stylesheet has a palette per data-appearance value; "system" is resolved here, and follows the OS live.
function applyAppearance() {
  document.documentElement.dataset.appearance = resolveAppearance(settings.appearance, systemPrefersDark.matches);
}

// Every control on the page names its setting in data-setting: switches are checkboxes, the appearance is a select.
for (const control of document.querySelectorAll("[data-setting]")) {
  const key = control.dataset.setting;
  const isSwitch = control.type === "checkbox";
  if (isSwitch) control.checked = settings[key];
  else control.value = settings[key];
  control.addEventListener("change", () => {
    settings = set(settings, key, isSwitch ? control.checked : control.value);
    save(window.localStorage, settings);
    applyAppearance();
  });
}

systemPrefersDark.addEventListener("change", applyAppearance);
applyAppearance();
