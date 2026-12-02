import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// Every switch on the page names its setting in data-setting.
const applyTheme = () => { document.documentElement.dataset.theme = settings.theme; };
applyTheme();

for (const input of document.querySelectorAll("input[data-setting]")) {
  const key = input.dataset.setting;
  input.checked = settings[key];
  input.addEventListener("change", () => {
    settings = set(settings, key, input.checked);
    save(window.localStorage, settings);
  });
}

// Choice settings (a select) work the same way.
for (const select of document.querySelectorAll("select[data-setting]")) {
  const key = select.dataset.setting;
  select.value = settings[key];
  select.addEventListener("change", () => {
    settings = set(settings, key, select.value);
    save(window.localStorage, settings);
    applyTheme();
  });
}
