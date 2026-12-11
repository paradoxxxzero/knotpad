import { arcLengths, resampleClosed } from "./geometry.js";
import { diagramArcs } from "./arcs.js";
import { autoQuandleId, findQuandleColoring, quandle } from "./quandle.js";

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
  { value: "crossing", label: "Crossing sign" },
  { value: "component", label: "Component" },
  { value: "arc", label: "Arc position" },
  { value: "quandle", label: "Quandle coloring" },
];

// One palette entry per quandle element: the hue rotates around the picked
// color's hue by the golden-angle conjugate, at the picked color's
// saturation and value. Shared by the tube and the library thumbnails, so
// the color picker drives every quandle-colored surface.
export const quandlePaletteColor = (color, value) => {
  const [h, s, v] = rgbToHsv(...color);
  return hsv((h + value * GOLDEN) % 1, s, v);
};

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
 * - 'quandle': one hue per arc of a quandle coloring (core/quandle.js) — the
 *   first non-constant coloring of the chosen quandle, each element a hue
 *   rotated around the picked color's by the golden angle (quandlePaletteColor).
 *   The picked color exactly when only constant colorings exist, null when no
 *   coloring could be found (degenerate, or budget exhausted).
 *
 * @param {object} diagram knot diagram (components + crossings)
 * @param {{colorBy?: string, color?: number[], sampleStep?: number,
 *   quandleId?: string}} options quandleId is a quandle id, or "auto"
 *   (default): the finest dihedral quandle the diagram's determinant
 *   permits, falling back to the built-in table (core/quandle.js); the
 *   densest of a bounded sample of the non-constant colorings is rendered.
 * @returns {number[][][]|null} per-curve arrays of [r,g,b] per point, or null
 */
export function colorCurves(
  diagram,
  {
    colorBy = "quandle",
    color = [0.35, 0.72, 1.0],
    sampleStep = 0.1,
    quandleId = "auto",
  } = {},
) {
  const [baseHue, baseSat, baseVal] = rgbToHsv(...color);
  const result = [];

  // Quandle mode: resolve the coloring once, then describe each component's
  // arcs as cyclic arc-length intervals [start, end) — the under visits of a
  // component cut its curve exactly where the decomposition cuts it. null
  // means no usable coloring was found (degenerate, or budget exhausted).
  let quandleMap = null;
  let quandleColors = null;
  let quandlePalette = null;
  if (colorBy === "quandle") {
    // "auto" resolves per diagram, so library thumbnails color each knot with
    // the quandle that distinguishes it rather than the current knot's.
    const q = quandle(
      quandleId === "auto" ? autoQuandleId(diagram) : quandleId,
    );
    const found = q ? findQuandleColoring(diagram, q) : null;
    if (!found || (!found.colors && !found.constantOnly)) return null;
    quandleColors = found.colors;
    // One swatch-derived hue per quandle element, hoisted out of the loop.
    if (quandleColors)
      quandlePalette = Array.from({ length: q.order }, (_, v) =>
        quandlePaletteColor(color, v),
      );
    const decomp = diagramArcs(diagram);
    if (!decomp) return null;
    quandleMap = [];
    for (let comp = 0; comp < diagram.components.length; comp++) {
      const pos = new Map();
      diagram.crossings.forEach((c, i) => {
        if (c.under.comp === comp && Number.isFinite(c.under.arc))
          pos.set(i, c.under.arc);
      });
      const entries = [];
      let ok = true;
      for (let id = 0; id < decomp.arcs.length; id++) {
        const arc = decomp.arcs[id];
        if (arc.comp !== comp) continue;
        if (arc.start < 0) {
          entries.push({ id, iv: null });
          continue;
        }
        const s = pos.get(arc.start);
        const e = pos.get(arc.end);
        if (s === undefined || e === undefined) {
          ok = false;
          break;
        }
        entries.push({ id, iv: s === e ? null : [s, e] });
      }
      if (!ok) return null;
      quandleMap.push(entries);
    }
  }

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
        if (colorBy === "quandle") {
          // The arc this point lies on, then its palette hue. No match (or
          // no coloring found) falls back to the picked color exactly.
          let value = null;
          if (quandleColors)
            for (const { id, iv } of quandleMap[comp])
              if (
                iv === null ||
                (iv[0] <= iv[1]
                  ? arc >= iv[0] && arc < iv[1]
                  : arc >= iv[0] || arc < iv[1])
              ) {
                value = quandleColors[id];
                break;
              }
          return value === null || value === undefined
            ? color
            : quandlePalette[value];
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
