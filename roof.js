// Roof estimate for a gable roof. Pure functions, so they run in the browser and in tests.

/** Area, rafter length and cost for a gable roof. Lengths in metres, pitch in degrees. */
export function estimate({ length, width, overhang, pitch, wastePercent, pricePerM2 }) {
  const values = { length, width, overhang, pitch, wastePercent, pricePerM2 };
  for (const [key, value] of Object.entries(values)) {
    if (!Number.isFinite(value) || value < 0) throw new Error(`Invalid ${key}`);
  }
  if (length <= 0 || width <= 0) throw new Error("Invalid size");
  if (pitch >= 80) throw new Error("Invalid pitch");

  const factor = 1 / Math.cos((pitch * Math.PI) / 180);
  const rafter = (width / 2 + overhang) * factor;
  const area = 2 * rafter * (length + 2 * overhang);
  const materialArea = area * (1 + wastePercent / 100);
  return {
    slopeFactor: factor,
    rafterLength: rafter,
    ridgeHeight: (width / 2) * Math.tan((pitch * Math.PI) / 180),
    area,
    materialArea,
    cost: materialArea * pricePerM2,
  };
}
