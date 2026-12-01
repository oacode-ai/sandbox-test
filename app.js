import { load, resolveAppearance, save, set } from "./settings.js";

let settings = load(window.localStorage);
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");

// The stylesheet has a palette per data-appearance value; "system" is resolved here, and follows the OS live.
function applyAppearance() {
  document.documentElement.dataset.appearance = resolveAppearance(settings.appearance, systemPrefersDark.matches);
}

// Every control on the page names its setting in data-setting. Switches are checkboxes; the appearance
// is a group of radio buttons, one per choice, and each radio's value is the setting's value.
for (const control of document.querySelectorAll("[data-setting]")) {
  const key = control.dataset.setting;
  const isRadio = control.type === "radio";
  if (isRadio) control.checked = settings[key] === control.value;
  else control.checked = settings[key];
  control.addEventListener("change", () => {
    if (isRadio && !control.checked) return;
    settings = set(settings, key, isRadio ? control.value : control.checked);
    save(window.localStorage, settings);
    applyAppearance();
  });
}

systemPrefersDark.addEventListener("change", applyAppearance);
applyAppearance();
