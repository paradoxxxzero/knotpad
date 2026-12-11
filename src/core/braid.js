import { arcLengths } from "./geometry.js";
import { tokensToText } from "./notation.js";

const TAU = Math.PI * 2;

/**
 * Build a braid closure as a smooth annular diagram.
 *
 * The braid direction runs around a circle and strand slots are concentric
 * radii. Each strand is sampled on a uniform angle grid; at a generator its
 * radius changes with a smoothstep, so strands weave over and under without
 * any stitched polylines or seams.
 *
 * @param {number} roundness scales how gradual the radial transitions are:
 *   small values step between slots almost abruptly (angular outline), large
 *   values sweep the strands slowly around the annulus (rounded outline).
 *   The window is clamped below half the generator spacing so two crossings
 *   never fight over one strand's transition.
 */
export function braidToDiagram(tokens, name = "Braid", roundness = 1) {
  const n = tokens.length ? Math.max(...tokens.map((t) => t.index)) + 1 : 1;
  const m = tokens.length;
  const radius = 1.45;
  const radialScale = 0.62;
  const radiusOfSlot = (slot) => radius + ((n - 1) / 2 - slot) * radialScale;
  const angleOfGenerator = (k) => (TAU * (k + 0.5)) / Math.max(1, m);
  const samples = Math.min(900, Math.max(360, m * 120));
  const step = TAU / samples;
  const spacing = TAU / Math.max(1, m);
  const window = Math.min(
    Math.min(0.34, spacing * 0.35) * roundness,
    spacing * 0.45,
  );

  const strandAt = Array.from({ length: n }, (_, id) => id);
  const events = Array.from({ length: n }, () => []);
  const rawCrossings = [];

  tokens.forEach((tok, k) => {
    const a = tok.index - 1;
    const b = a + 1;
    const idA = strandAt[a];
    const idB = strandAt[b];
    const overId = tok.sign > 0 ? idA : idB;
    const theta = angleOfGenerator(k);
    const rA = radiusOfSlot(a);
    const rB = radiusOfSlot(b);

    events[idA].push({ theta, from: rA, to: rB, k, over: idA === overId });
    events[idB].push({ theta, from: rB, to: rA, k, over: idB === overId });
    rawCrossings.push({ theta, r: (rA + rB) / 2, sign: tok.sign });

    [strandAt[a], strandAt[b]] = [strandAt[b], strandAt[a]];
  });

  const strandSamples = [];
  for (let id = 0; id < n; id++) {
    const list = events[id];
    const polar = [];
    for (let i = 0; i < samples; i++) {
      const theta = i * step;
      let r = radiusOfSlot(id);
      for (const ev of list) {
        if (theta < ev.theta - window) break;
        if (theta <= ev.theta + window) {
          const t = (theta - (ev.theta - window)) / (2 * window);
          const eased = t * t * (3 - 2 * t);
          r = ev.from + (ev.to - ev.from) * eased;
          break;
        }
        r = ev.to;
      }
      polar.push([r * Math.cos(theta), r * Math.sin(theta)]);
    }
    strandSamples.push(polar);
  }

  // At θ=2π each identity sits in some slot; the braid closure joins it to
  // the strand that started in that same slot.
  const endSlotOf = Array.from({ length: n }, (_, i) => i);
  for (let slot = 0; slot < n; slot++) endSlotOf[strandAt[slot]] = slot;

  const components = [];
  const crossingEndpoints = new Map();
  const visited = new Set();

  for (let start = 0; start < n; start++) {
    if (visited.has(start)) continue;
    const points = [];
    const marks = [];
    let current = start;
    do {
      visited.add(current);
      const offset = points.length;
      points.push(...strandSamples[current]);
      for (const ev of events[current]) {
        marks.push({
          k: ev.k,
          pointIndex: offset + (Math.round(ev.theta / step) % samples),
          over: ev.over,
        });
      }
      current = endSlotOf[current];
    } while (current !== start && !visited.has(current));

    const comp = components.length;
    components.push({ points });
    const arcs = arcLengths(points, true);
    for (const mark of marks) {
      const entry = crossingEndpoints.get(mark.k) ?? {};
      const key = mark.over ? "over" : "under";
      entry[key] = {
        comp,
        arc: arcs[mark.pointIndex] ?? 0,
        pointIndex: mark.pointIndex,
      };
      crossingEndpoints.set(mark.k, entry);
    }
  }

  const crossings = rawCrossings.map((c, k) => {
    const endpoints = crossingEndpoints.get(k) ?? {};
    return {
      x: c.r * Math.cos(c.theta),
      y: c.r * Math.sin(c.theta),
      sign: c.sign,
      over: endpoints.over ?? { comp: 0, arc: 0, pointIndex: 0 },
      under: endpoints.under ?? { comp: 0, arc: 0, pointIndex: 0 },
    };
  });

  return {
    name,
    source: "braid",
    braid: tokensToText(tokens),
    strands: n,
    crossingsCount: m,
    components,
    crossings,
  };
}
