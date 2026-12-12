// Bidirectional notation conversion: a braid word from a Gauss code and an
// oriented Gauss code from a braid word. Neither direction returns a result
// that fails verification.
//
// Alexander's theorem guarantees some closed braid for every link. This uses
// the Seifert-circle construction: oriented smoothing pairs the two passes
// through each crossing, so every crossing becomes a band between two
// Seifert circles, and the band's circle ranks give a braid generator.
// The full Yamada algorithm also rotates nested circles to make every band
// adjacent; that step is not implemented here, so a candidate is accepted
// only when its closure matches the source diagram's Fox determinant and
// quandle coloring counts. A missing result is reported, never guessed.

import { gaussToDiagram, parseGauss, TABLE_MAX_CROSSINGS } from "./gauss.js";
import { braidToDiagram } from "./braid.js";
import { tokensToText } from "./notation.js";
import { diagramArcs } from "./arcs.js";
import { QUANDLES, quandleColoringStats, foxDeterminant } from "./quandle.js";

function seifert(comps) {
  const visits = [];
  comps.forEach((list, ci) =>
    list.forEach((v, pos) => visits.push({ ...v, ci, pos })),
  );
  const pair = new Map();
  visits.forEach((v, i) =>
    pair.set(v.cross, [...(pair.get(v.cross) ?? []), i]),
  );
  const indexOf = new Map(visits.map((v, i) => [`${v.ci}:${v.pos}`, i]));
  const circleOf = new Array(visits.length).fill(-1);
  const cycles = [];
  let s = 0;
  for (let i = 0; i < visits.length; i++) {
    if (circleOf[i] >= 0) continue;
    const cycle = [];
    let cur = i;
    while (circleOf[cur] < 0) {
      circleOf[cur] = s;
      cycle.push(cur);
      const [a, b] = pair.get(visits[cur].cross);
      const other = visits[cur === a ? b : a];
      cur = indexOf.get(
        `${other.ci}:${(other.pos + 1) % comps[other.ci].length}`,
      );
    }
    cycles.push(cycle);
    s++;
  }
  return { visits, pair, circleOf, cycles, s };
}

// buildPolys emits one vertex plus nine arc samples per visit, so a visit's
// planar position sits at polyline index 10*pos.
function nestingDepth(cycles, visits, diagram) {
  const polys = cycles.map((cycle) =>
    cycle.map(
      (i) => diagram.components[visits[i].ci]?.points[10 * visits[i].pos],
    ),
  );
  const inside = (pt, poly) => {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      if (!poly[i] || !poly[j]) return false;
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (
        yi > pt[1] !== yj > pt[1] &&
        pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi
      )
        hit = !hit;
    }
    return hit;
  };
  return polys.map((poly, k) =>
    polys.reduce(
      (n, other, j) =>
        n + (j !== k && poly[0] && inside(poly[0], other) ? 1 : 0),
      0,
    ),
  );
}

function candidates(comps, diagram) {
  const { pair, circleOf, cycles, visits, s } = seifert(comps);
  const cx =
    diagram.crossings.reduce((n, c) => n + c.x, 0) /
    (diagram.crossings.length || 1);
  const cy =
    diagram.crossings.reduce((n, c) => n + c.y, 0) /
    (diagram.crossings.length || 1);
  const byAngle = diagram.crossings
    .map((c, i) => ({ i, angle: Math.atan2(c.y - cy, c.x - cx) }))
    .sort((a, b) => a.angle - b.angle)
    .map((x) => x.i);

  // Two plausible radial orders: first code visit, and deepest nesting
  // first. Both are deterministic; verification picks between them.
  const depth = nestingDepth(cycles, visits, diagram);
  const orders = [
    [...Array(s).keys()],
    [...Array(s).keys()].sort((a, b) => depth[b] - depth[a] || a - b),
  ];
  const out = [];
  for (const order of orders) {
    const rank = new Map(order.map((k, i) => [k, i]));
    for (const reversed of [false, true]) {
      const sequence = reversed ? [...byAngle].reverse() : byAngle;
      const tokens = sequence.map((i) => {
        const [a, b] = pair.get(i + 1);
        const ra = rank.get(circleOf[a]);
        const rb = rank.get(circleOf[b]);
        return {
          index: Math.min(ra, rb) + 1,
          sign: diagram.crossings[i].sign > 0 ? 1 : -1,
        };
      });
      out.push(tokens);
    }
  }
  return out;
}

const determinantOf = (d) => foxDeterminant(diagramArcs(d));
const coloringOf = (d) => {
  const stats = new Map(quandleColoringStats(d).map((x) => [x.quandle.id, x]));
  return QUANDLES.map((q) => `${q.id}:${stats.get(q.id)?.total ?? "?"}`).join(
    " ",
  );
};

/**
 * @param {Array<Array<{cross:number, sign:number}>>} comps
 * @returns {{tokens: Array<{index:number, sign:number}>, text: string}|null}
 *   null means no derived word passed verification — not a claim that no
 *   braid exists.
 */
export function gaussToBraid(comps) {
  const source = gaussToDiagram(comps, "source");
  const det = determinantOf(source);
  const colors = coloringOf(source);
  for (const tokens of candidates(comps, source)) {
    try {
      const closure = braidToDiagram(tokens, "derived");
      if (determinantOf(closure) === det && coloringOf(closure) === colors)
        return { tokens, text: tokensToText(tokens) };
    } catch {
      // A candidate that cannot be laid out is simply not accepted.
    }
  }
  return null;
}

/**
 * Read an oriented Gauss code off a braid closure: every crossing endpoint
 * records which component and which sample passes over or under, so walking
 * each component in order lists its visits with the right signs.
 *
 * @param {Array<{index:number, sign:number}>} tokens
 * @returns {{comps: Array<Array<{cross:number, sign:number}>>, text: string}|null}
 *   null means the derived code was invalid, could not be laid out, or
 *   failed verification — never a guess.
 */
export function braidToGauss(tokens) {
  const source = braidToDiagram(tokens, "source");
  const visits = source.components.map(() => new Map());
  source.crossings.forEach((c, k) => {
    visits[c.over.comp].set(c.over.pointIndex, { cross: k + 1, sign: 1 });
    visits[c.under.comp].set(c.under.pointIndex, { cross: k + 1, sign: -1 });
  });
  const comps = source.components.map((c, ci) => {
    const list = [];
    for (let p = 0; p < c.points.length; p++) {
      const visit = visits[ci].get(p);
      if (visit) list.push({ cross: visit.cross, sign: visit.sign });
    }
    return list;
  });
  const text = comps
    .map(
      (list) =>
        `{${list.map((v) => `${v.sign > 0 ? "" : "-"}${v.cross}`).join(", ")}}`,
    )
    .join(", ");
  const parsed = parseGauss(text, { maxCrossings: TABLE_MAX_CROSSINGS });
  if (parsed.state !== "ok") return null;
  try {
    const derived = gaussToDiagram(parsed.tokens, "derived");
    if (
      determinantOf(derived) !== determinantOf(source) ||
      coloringOf(derived) !== coloringOf(source)
    )
      return null;
  } catch {
    return null; // a valid code the planar layout cannot realize
  }
  return { comps, text };
}
