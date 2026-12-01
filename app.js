import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// "system" leaves the attribute off so the stylesheet follows prefers-color-scheme.
const applyTheme = () => {
  if (settings.theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = settings.theme;
};
applyTheme();

// Every control on the page names its setting in data-setting: switches are checkboxes, the theme is a radio group.
for (const input of document.querySelectorAll("[data-setting]")) {
  const key = input.dataset.setting;
  const isSwitch = input.type === "checkbox";
  if (isSwitch) input.checked = settings[key];
  else input.checked = input.value === settings[key];
  input.addEventListener("change", () => {
    if (!isSwitch && !input.checked) return;
    settings = set(settings, key, isSwitch ? input.checked : input.value);
    save(window.localStorage, settings);
    applyTheme();
  });
}
