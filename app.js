import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// "system" leaves the theme to the prefers-color-scheme media query in styles.css.
const applyTheme = () => {
  if (settings.appearance === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = settings.appearance;
};
applyTheme();

// Every switch and radio on the page names its setting in data-setting.
for (const input of document.querySelectorAll("[data-setting]")) {
  const key = input.dataset.setting;
  const isSwitch = input.type === "checkbox";
  if (isSwitch) input.checked = settings[key];
  else input.checked = input.value === String(settings[key]);
  input.addEventListener("change", () => {
    if (!isSwitch && !input.checked) return;
    settings = set(settings, key, isSwitch ? input.checked : input.value);
    save(window.localStorage, settings);
    applyTheme();
  });
}
