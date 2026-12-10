// Small 2D/3D geometry helpers. No dependencies.

export const sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
export const scale2 = (a, s) => [a[0] * s, a[1] * s];
export const dist2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const cross = (a, b) => a[0] * b[1] - a[1] * b[0];

/** Intersection of segments p1-p2 and p3-p4, or null. */
export function segmentIntersection(p1, p2, p3, p4) {
  const d1 = sub2(p2, p1);
  const d2 = sub2(p4, p3);
  const denom = cross(d1, d2);
  if (Math.abs(denom) < 1e-10) return null;
  const diff = sub2(p3, p1);
  const t = cross(diff, d2) / denom;
  const u = cross(diff, d1) / denom;
  const eps = 1e-6;
  if (t < eps || t > 1 - eps || u < eps || u > 1 - eps) return null;
  return { t, u, x: p1[0] + d1[0] * t, y: p1[1] + d1[1] * t };
}

/**
 * Self-intersections of a polyline. `closed` also tests the last-first segment.
 * Returns crossings with the segment indices and intersection coordinates.
 */
export function findSelfIntersections(points, closed = true) {
  const result = [];
  const count = points.length;
  const segmentCount = closed ? count : count - 1;
  for (let i = 0; i < segmentCount; i++) {
    const i2 = (i + 1) % count;
    for (let j = i + 2; j < segmentCount; j++) {
      // Adjacent segments share an endpoint; the closing pair is adjacent too.
      if (i === 0 && j === segmentCount - 1) continue;
      const j2 = (j + 1) % count;
      const hit = segmentIntersection(
        points[i],
        points[i2],
        points[j],
        points[j2],
      );
      if (hit) result.push({ i, j, ...hit });
    }
  }
  return result;
}

/** Cumulative arc lengths. arcs[k] is the length up to points[k]. */
export function arcLengths(points, closed = false) {
  const arcs = [0];
  for (let k = 1; k < points.length; k++) {
    arcs.push(arcs[k - 1] + dist2(points[k - 1], points[k]));
  }
  if (closed)
    arcs.push(arcs[arcs.length - 1] + dist2(points.at(-1), points[0]));
  return arcs;
}

/** Uniform Catmull-Rom refinement of a closed polyline. */
export function catmullRomClosed(points, subdivisions = 4) {
  if (points.length < 3) return points.slice();
  const out = [];
  const n = points.length;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    for (let s = 0; s < subdivisions; s++) {
      const t = s / subdivisions;
      const t2 = t * t;
      const t3 = t2 * t;
      const outPoint = Array.from(
        { length: p1.length },
        (_, c) =>
          0.5 *
          (2 * p1[c] +
            (-p0[c] + p2[c]) * t +
            (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 +
            (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3),
      );
      out.push(outPoint);
    }
  }
  return out;
}

/** Simple Laplacian smoothing pass on a closed polyline. */
export function smoothClosed(points, amount = 0.25, iterations = 1) {
  let current = points;
  for (let k = 0; k < iterations; k++) {
    const n = current.length;
    current = current.map((p, i) => {
      const prev = current[(i - 1 + n) % n];
      const next = current[(i + 1) % n];
      return p.map(
        (v, d) => v * (1 - amount) + ((prev[d] + next[d]) / 2) * amount,
      );
    });
  }
  return current;
}

/** Resample a closed polyline to roughly uniform spacing. */
export function resampleClosed(points, spacing) {
  if (points.length < 3) return points.slice();
  const arcs = arcLengths(points, true);
  const total = arcs.at(-1);
  const count = Math.max(12, Math.round(total / spacing));
  const out = [];
  let seg = 0;
  for (let k = 0; k < count; k++) {
    const target = (k / count) * total;
    while (seg < points.length && arcs[seg + 1] < target) seg++;
    const a = points[seg];
    const b = points[(seg + 1) % points.length];
    const span = arcs[seg + 1] - arcs[seg] || 1;
    const t = (target - arcs[seg]) / span;
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}
