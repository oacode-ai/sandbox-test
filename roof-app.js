import { estimate } from "./roof.js";

const form = document.querySelector("form");
const out = (name) => document.querySelector(`[data-out="${name}"]`);
const num = (name) => form.elements[name].valueAsNumber;

function update() {
  const error = document.getElementById("error");
  try {
    const r = estimate({
      length: num("length"), width: num("width"), overhang: num("overhang"),
      pitch: num("pitch"), wastePercent: num("waste"), pricePerM2: num("price"),
    });
    error.hidden = true;
    out("area").textContent = `${r.area.toFixed(1)} m²`;
    out("material").textContent = `${r.materialArea.toFixed(1)} m²`;
    out("rafter").textContent = `${r.rafterLength.toFixed(2)} m`;
    out("ridge").textContent = `${r.ridgeHeight.toFixed(2)} m`;
    out("cost").textContent = r.cost.toLocaleString(undefined, { maximumFractionDigits: 0 });
  } catch {
    error.hidden = false;
  }
}

form.addEventListener("input", update);
form.addEventListener("submit", (e) => e.preventDefault());
update();
