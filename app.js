import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// "system" leaves the choice to styles.css's prefers-color-scheme rule; "light" and "dark" override it.
function applyTheme(darkMode) {
  document.documentElement.dataset.theme = darkMode;
}

applyTheme(settings.darkMode);

// Every switch and choice on the page names its setting in data-setting.
for (const input of document.querySelectorAll("input[data-setting], select[data-setting]")) {
  const key = input.dataset.setting;
  if (input.type === "checkbox") {
    input.checked = settings[key];
  } else {
    input.value = settings[key];
  }
  input.addEventListener("change", () => {
    const value = input.type === "checkbox" ? input.checked : input.value;
    settings = set(settings, key, value);
    save(window.localStorage, settings);
    if (key === "darkMode") applyTheme(value);
  });
}
