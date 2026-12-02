import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// Every switch on the page names its setting in data-setting.
for (const input of document.querySelectorAll("input[data-setting]")) {
  const key = input.dataset.setting;
  input.checked = settings[key];
  input.addEventListener("change", () => {
    settings = set(settings, key, input.checked);
    save(window.localStorage, settings);
  });
}

// The theme: "system" leaves the colour scheme to the OS; light and dark force it.
const themeInputs = document.querySelectorAll("input[data-theme]");
const applyTheme = () => {
  document.documentElement.dataset.theme = settings.theme;
  for (const input of themeInputs) input.checked = input.value === settings.theme;
};
applyTheme();
for (const input of themeInputs) {
  input.addEventListener("change", () => {
    settings = set(settings, "theme", input.value);
    save(window.localStorage, settings);
    applyTheme();
  });
}
