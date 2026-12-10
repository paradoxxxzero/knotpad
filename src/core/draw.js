import {
  arcLengths,
  catmullRomClosed,
  findSelfIntersections,
  smoothClosed,
  sub2,
} from "./geometry.js";

export function tangentAt(points, arcs, arc) {
  const total = arcs.at(-1);
  const target = ((arc % total) + total) % total;
  let seg = 0;
  while (seg < points.length - 1 && arcs[seg + 1] < target) seg++;
  const a = points[seg];
  const b = points[(seg + 1) % points.length];
  const span = arcs[seg + 1] - arcs[seg] || 1;
  const t = (target - arcs[seg]) / span;
  const point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const dir = sub2(b, a);
  const len = Math.hypot(dir[0], dir[1]) || 1;
  return { point, dir: [dir[0] / len, dir[1] / len] };
}

/**
 * The curve the 2D panel actually renders from a raw stroke: Catmull-Rom
 * refinement plus one light Laplacian pass. Crossings are detected on this
 * curve, so gap positions and 3D lifts always refer to the visible line.
 */
export const DRAW_SUB = 4;
export const displayCurve = (points) =>
  smoothClosed(catmullRomClosed(points, DRAW_SUB), 0.12, 1);

/**
 * Tangent-matched bridge that closes an open stroke back onto its start.
 * The curve leaves the stroke end along its direction of travel and meets
 * the stroke start head-on, so the automatic closure follows the drawn
 * curve instead of cutting back with a straight chord. Returns the interior
 * sample points (excluding both endpoints), or null when the stroke is too
 * short or already closed.
 */
export function closingBridge(points) {
  const n = points.length;
  if (n < 4) return null;
  const first = points[0];
  const last = points[n - 1];
  const gap = Math.hypot(first[0] - last[0], first[1] - last[1]);
  if (gap < 1e-9) return null;
  const dir = (a, b) => {
    const d = [b[0] - a[0], b[1] - a[1]];
    const len = Math.hypot(d[0], d[1]) || 1;
    return [d[0] / len, d[1] / len];
  };
  // Two-segment averages keep hand jitter from skewing the end tangents.
  const tEnd = dir(points[n - 3], last);
  const tStart = dir(first, points[2]);
  const h = gap * 0.4;
  const b1 = [last[0] + tEnd[0] * h, last[1] + tEnd[1] * h];
  const b2 = [first[0] - tStart[0] * h, first[1] - tStart[1] * h];
  const k = Math.min(24, Math.max(6, Math.round(gap * 6)));
  const bridge = [];
  for (let i = 1; i < k; i++) {
    const t = i / k;
    const mt = 1 - t;
    const w0 = mt * mt * mt;
    const w1 = 3 * mt * mt * t;
    const w2 = 3 * mt * t * t;
    const w3 = t * t * t;
    bridge.push([
      w0 * last[0] + w1 * b1[0] + w2 * b2[0] + w3 * first[0],
      w0 * last[1] + w1 * b1[1] + w2 * b2[1] + w3 * first[1],
    ]);
  }
  return bridge;
}

/** The stroke closed into a full loop, bridging the end back to the start. */
export function closeStroke(points) {
  const bridge = closingBridge(points);
  return bridge ? [...points, ...bridge] : points;
}

/**
 * Build a diagram from a hand-drawn polyline. `close: false` (used when
 * editing) rebuilds crossings without re-bridging an already closed curve.
 */
export function diagramFromDrawing(
  points,
  previous = null,
  { close = true } = {},
) {
  const closed = close ? closeStroke(points) : points;
  const display = displayCurve(closed);
  const arcs = arcLengths(display, true);
  const hits = findSelfIntersections(display, true).filter((hit) => {
    // Ignore near-adjacent segments: Catmull-Rom overshoot on sharp corners
    // can create tiny loops that are not real crossings.
    const sep = Math.abs(hit.i - hit.j);
    return Math.min(sep, display.length - sep) >= 4;
  });
  const oldCrossings = previous?.crossings ?? [];
  const oldTangents = oldCrossings.map((c) => {
    const comp = previous.components[c.over.comp];
    const compCurve = comp.display ?? comp.points;
    const compArcs = arcLengths(compCurve, true);
    return {
      x: c.x,
      y: c.y,
      dir: tangentAt(compCurve, compArcs, c.over.arc).dir,
    };
  });

  const crossings = hits.map((hit, index) => {
    const arcAtI = arcs[hit.i] + hit.t * (arcs[hit.i + 1] - arcs[hit.i]);
    const arcAtJ = arcs[hit.j] + hit.u * (arcs[hit.j + 1] - arcs[hit.j]);
    const dirI = sub2(display[(hit.i + 1) % display.length], display[hit.i]);
    const dirJ = sub2(display[(hit.j + 1) % display.length], display[hit.j]);
    const norm = (v) => {
      const l = Math.hypot(v[0], v[1]) || 1;
      return [v[0] / l, v[1] / l];
    };
    const ni = norm(dirI);
    const nj = norm(dirJ);

    let overIsI = index % 2 === 0;
    if (oldTangents.length) {
      let best = -1;
      let bestDist = Infinity;
      oldTangents.forEach((old, k) => {
        const d = Math.hypot(old.x - hit.x, old.y - hit.y);
        if (d < bestDist) {
          bestDist = d;
          best = k;
        }
      });
      if (best >= 0 && bestDist < 0.6) {
        const old = oldTangents[best];
        const alignI = Math.abs(old.dir[0] * ni[0] + old.dir[1] * ni[1]);
        const alignJ = Math.abs(old.dir[0] * nj[0] + old.dir[1] * nj[1]);
        overIsI = alignI >= alignJ;
      }
    }

    // Each endpoint keeps its own branch's arc and index — the two must
    // never be taken from different branches.
    const iEnd = { comp: 0, arc: arcAtI, pointIndex: hit.i };
    const jEnd = { comp: 0, arc: arcAtJ, pointIndex: hit.j };
    const over = overIsI ? iEnd : jEnd;
    const under = overIsI ? jEnd : iEnd;
    return {
      x: hit.x,
      y: hit.y,
      sign: 1,
      over,
      under,
    };
  });

  return {
    name: "Drawing",
    source: "draw",
    braid: "",
    strands: 1,
    crossingsCount: crossings.length,
    components: [{ points: closed.map((p) => [...p]), display }],
    crossings,
  };
}
