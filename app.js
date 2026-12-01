import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// "system" leaves the colour scheme to the browser (prefers-color-scheme); see styles.css.
const applyAppearance = () => {
  document.documentElement.dataset.theme = settings.appearance;
};
applyAppearance();

// Every control on the page names its setting in data-setting: switches hold booleans, selects hold choices.
for (const input of document.querySelectorAll("[data-setting]")) {
  const key = input.dataset.setting;
  const isSwitch = input.type === "checkbox";
  if (isSwitch) input.checked = settings[key];
  else input.value = settings[key];
  input.addEventListener("change", () => {
    settings = set(settings, key, isSwitch ? input.checked : input.value);
    save(window.localStorage, settings);
    applyAppearance();
  });
}
