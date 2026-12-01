import { load, save, set } from "./settings.js";

let settings = load(window.localStorage);

// "system" leaves the choice to styles.css's prefers-color-scheme rule; "light" and "dark" override it.
function applyTheme(darkMode) {
  document.documentElement.dataset.theme = darkMode;
}

applyTheme(settings.darkMode);

// Every switch and choice on the page names its setting in data-setting.
// A radio button is one option of its group: it is checked when its value is the saved one.
for (const input of document.querySelectorAll("input[data-setting]")) {
  const key = input.dataset.setting;
  if (input.type === "checkbox") {
    input.checked = settings[key];
  } else if (input.type === "radio") {
    input.checked = input.value === settings[key];
  }
  input.addEventListener("change", () => {
    // A radio's change fires only on the option just picked, so its value is the new setting.
    const value = input.type === "checkbox" ? input.checked : input.value;
    settings = set(settings, key, value);
    save(window.localStorage, settings);
    if (key === "darkMode") applyTheme(value);
  });
}
