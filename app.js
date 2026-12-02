import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

const applyTheme = () => {
  if (settings.theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = settings.theme;
};
applyTheme();

// Every control on the page names its setting in data-setting.
const read = (input) => (input.type === "checkbox" ? input.checked : input.value);
for (const input of document.querySelectorAll("[data-setting]")) {
  const key = input.dataset.setting;
  if (input.type === "checkbox") input.checked = settings[key];
  else if (input.type === "radio") input.checked = input.value === settings[key];
  input.addEventListener("change", () => {
    settings = set(settings, key, read(input));
    save(window.localStorage, settings);
    applyTheme();
  });
}
