import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

const applyTheme = () => {
  document.documentElement.dataset.theme = settings.theme;
};
applyTheme();

// Every control on the page names its setting in data-setting: switches are checkboxes,
// segmented controls are radio buttons sharing one setting, and the rest hold a value.
for (const input of document.querySelectorAll("[data-setting]")) {
  const key = input.dataset.setting;
  const type = input.type;
  if (type === "checkbox") input.checked = settings[key];
  else if (type === "radio") input.checked = input.value === settings[key];
  else input.value = settings[key];
  input.addEventListener("change", () => {
    if (type === "radio" && !input.checked) return;
    settings = set(settings, key, type === "checkbox" ? input.checked : input.value);
    save(window.localStorage, settings);
    applyTheme();
  });
}
