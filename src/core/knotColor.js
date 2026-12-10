import { arcLengths, resampleClosed } from "./geometry.js";

// Same Gaussian width as the lift field in core/lift.js, so colors trace
// exactly the same neighborhood around a crossing as the 3D lift does.
const WIDTH = 0.46;
// Golden-angle conjugate: spreads component hues evenly for any component count.
const GOLDEN = 0.618033988749895;

const hsv = (h, s, v) => {
  const seg = Math.floor(h * 6);
  const f = h * 6 - seg;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  return [
    [v, t, p],
    [q, v, p],
    [p, v, t],
    [p, q, v],
    [t, p, v],
    [v, p, q],
  ][seg % 6];
};

const mix = (a, b, t) => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const rgbToHsv = (r, g, b) => {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d > 1e-12) {
    if (max === r) h = (g - b) / d;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    if (h < 0) h += 6;
    h /= 6;
  }
  return [h, max > 0 ? d / max : 0, max];
};

export const COLOR_BY_OPTIONS = [
  { value: "none", label: "Off" },
  { value: "crossing", label: "Crossing sign" },
  { value: "component", label: "Component" },
  { value: "arc", label: "Arc position" },
];

/**
 * Per-point RGB colors for each closed curve, derived from knot structure.
 *
 * Mirrors diagramToCurves' parameterization exactly: the same base curve
 * (display ?? points) resampled at the same step, and components with fewer
 * than 3 raw points are skipped by both — so the returned array aligns index
 * for index with the tube's rings. Pass the same sampleStep the curves use.
 *
 * - 'crossing': signed lift influence — warm where the strand passes over,
 *   cool where it passes under (Gaussian falloff along the curve).
 * - 'component': one hue per strand component — component 0 takes the
 *   selected color exactly, the rest rotate around the hue circle.
 * - 'arc': rainbow along the curve's arc length.
 *
 * @param {object} diagram knot diagram (components + crossings)
 * @param {{colorBy?: string, color?: number[], sampleStep?: number}} options
 * @returns {number[][][]|null} per-curve arrays of [r,g,b] per point, or null
 */
export function colorCurves(
  diagram,
  { colorBy = "none", color = [0.35, 0.72, 1.0], sampleStep = 0.1 } = {},
) {
  if (colorBy === "none") return null;
  const [baseHue, baseSat, baseVal] = rgbToHsv(...color);
  const result = [];

  for (let comp = 0; comp < diagram.components.length; comp++) {
    const raw = diagram.components[comp].points;
    if (raw.length < 3) continue;
    const base = diagram.components[comp].display ?? raw;
    const flat = resampleClosed(base, sampleStep);
    const arcs = arcLengths(flat, true);
    const total = arcs.at(-1) || 1;
    const relevant = diagram.crossings.filter(
      (c) => c.over.comp === comp || c.under.comp === comp,
    );

    result.push(
      flat.map((_, i) => {
        const arc = arcs[i];
        if (colorBy === "component") {
          return hsv((baseHue + comp * GOLDEN) % 1, baseSat, baseVal);
        }
        if (colorBy === "arc") {
          return hsv((arc / total + comp * 0.11) % 1, 0.8, 1);
        }
        // 'crossing': signed influence, over = +1, under = -1 (as in lift.js).
        let influence = 0;
        for (const crossing of relevant) {
          for (const [role, sign] of [
            ["over", 1],
            ["under", -1],
          ]) {
            const endpoint = crossing[role];
            if (endpoint.comp !== comp) continue;
            const rawDist = Math.abs(arc - endpoint.arc);
            const d = Math.min(rawDist, total - rawDist);
            influence += sign * Math.exp(-0.5 * (d / WIDTH) ** 2);
          }
        }
        const t = Math.max(-1, Math.min(1, influence));
        return t >= 0
          ? mix(color, [1.0, 0.42, 0.22], t)
          : mix(color, [0.25, 0.62, 1.0], -t);
      }),
    );
  }
  return result;
}
