// The quote form has no backend yet: confirm the request on the page itself.
const form = document.querySelector("#quote-form");
const done = document.querySelector(".done");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.hidden = true;
  done.hidden = false;
  done.focus?.();
});