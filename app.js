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

// The theme is a three-way choice, so it's a segmented control (radios) rather than a switch.
const applyTheme = () => {
  const theme = ["light", "dark"].includes(settings.theme) ? settings.theme : "system";
  document.documentElement.dataset.theme = theme;
};
const themeRadios = document.querySelectorAll('input[name="theme"]');
for (const radio of themeRadios) {
  radio.checked = radio.value === (["light", "dark"].includes(settings.theme) ? settings.theme : "system");
  radio.addEventListener("change", () => {
    settings = set(settings, "theme", radio.value);
    save(window.localStorage, settings);
    applyTheme();
  });
}
applyTheme();
