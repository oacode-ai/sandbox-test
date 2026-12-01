import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

const applyTheme = () => {
  document.documentElement.dataset.theme = settings.theme;
};
applyTheme();

const themeSelect = document.querySelector("select[data-theme-setting]");
themeSelect.value = settings.theme;
themeSelect.addEventListener("change", () => {
  settings = set(settings, "theme", themeSelect.value);
  save(window.localStorage, settings);
  applyTheme();
});

// Every switch on the page names its setting in data-setting.
for (const input of document.querySelectorAll("input[data-setting]")) {
  const key = input.dataset.setting;
  input.checked = settings[key];
  input.addEventListener("change", () => {
    settings = set(settings, key, input.checked);
    save(window.localStorage, settings);
  });
}
