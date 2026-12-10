// Knot invariants computed from the planar diagram geometry.
//
// Crossings come from the diagram's own crossing data (positions + component
// roles); the component curves are cut at those positions to build the planar
// graph — every polyline point and every crossing is a vertex, edges are the
// consecutive pieces, walked in component orientation. Keeping every polyline
// point preserves the exact rotation system, so faces match the drawn curves.
// Crossing signs come from the over/under strand directions (calibrated
// against braid generator signs). The determinant is the reduced Laplacian
// minor of the Tait graph — valid for alternating diagrams, guarded by an
// alternation check — with exact integer Bareiss elimination.

import { segmentIntersection } from "./geometry.js";

const TAU = Math.PI * 2;
const PI = Math.PI;

// A crossing position counts as lying on a segment when it is this close;
// braid chords deviate from the exact crossing point by ~0.01 at most.
const CROSS_TOL = 0.05;

const angleOf = (v) => {
  const a = Math.atan2(v[1], v[0]);
  return a < 0 ? a + TAU : a;
};

const posKey = (x, y) => `${Math.round(x * 1e6)},${Math.round(y * 1e6)}`;

/** Projection of p onto segment a-b: { t (clamped), dist }. */
function projectToSegment(a, b, p) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return { t: 0, dist: Math.hypot(p[0] - a[0], p[1] - a[1]) };
  let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return {
    t,
    dist: Math.hypot(p[0] - (a[0] + dx * t), p[1] - (a[1] + dy * t)),
  };
}

/**
 * Planar structure: vertices are polyline points and crossings (merged by
 * position), edges are consecutive pieces along each component.
 * @param {number[][][]} comps  closed polylines (oriented)
 * @param {Array} crossings     diagram crossings with x, y, over/under comps
 */
function buildStructure(comps, crossings) {
  const vertexKeys = new Map();
  const vertices = [];
  const vertexAt = (x, y) => {
    const key = posKey(x, y);
    let v = vertexKeys.get(key);
    if (!v) {
      v = { id: vertices.length, x, y, crossing: false, out: [], incident: [] };
      vertexKeys.set(key, v);
      vertices.push(v);
    }
    return v;
  };

  const edges = [];
  const addEdge = (v0, v1, comp) => {
    if (v0.id === v1.id) return;
    const e = { id: edges.length, v0, v1, comp };
    edges.push(e);
    v0.incident.push(e);
    v1.incident.push(e);
  };

  // Cuts: where to split each component's polyline at a crossing. Both
  // strands through a crossing must be cut at their exact mutual intersection
  // point so the two cut vertices merge into one degree-4 crossing vertex.
  // Tier 1 uses the diagram's own endpoint segments (±1 sample offsets cover
  // braid grids where the crossing falls between samples); tier 2 scans all
  // segments near the crossing for a proper intersection; tier 3 (no cuts)
  // handles crossings that sit exactly on a shared polyline vertex.
  const cutsByComp = comps.map(() => []);
  const crossVertex = crossings.map(() => -1);
  const segEnds = (ci, s) => {
    const pts = comps[ci];
    const n = pts.length;
    return [pts[s], pts[(s + 1) % n]];
  };
  const adjacentSameComp = (c1, s1, c2, s2) => {
    if (c1 !== c2) return false;
    const n = comps[c1].length;
    const sep = Math.abs(s1 - s2);
    return Math.min(sep, n - sep) < 2;
  };

  crossings.forEach((c, i) => {
    // Tier 1: the endpoint segments the diagram itself names.
    const oe = c.over;
    const ue = c.under;
    if (oe && ue && Number.isInteger(oe.comp) && Number.isInteger(ue.comp)) {
      let done = false;
      for (const off1 of [-1, 0, 1]) {
        for (const off2 of [-1, 0, 1]) {
          if (done) break;
          const s1 = oe.pointIndex + off1;
          const s2 = ue.pointIndex + off2;
          if (s1 < 0 || s2 < 0) continue;
          if (adjacentSameComp(oe.comp, s1, ue.comp, s2)) continue;
          const [a1, b1] = segEnds(oe.comp, s1 % comps[oe.comp].length);
          const [a2, b2] = segEnds(ue.comp, s2 % comps[ue.comp].length);
          const hit = segmentIntersection(a1, b1, a2, b2);
          if (!hit) continue;
          if (Math.hypot(hit.x - c.x, hit.y - c.y) > 0.1) continue;
          cutsByComp[oe.comp].push({
            seg: s1 % comps[oe.comp].length,
            t: hit.t,
            cross: i,
          });
          cutsByComp[ue.comp].push({
            seg: s2 % comps[ue.comp].length,
            t: hit.u,
            cross: i,
          });
          done = true;
        }
      }
      if (done) return;
    }
    // Tier 2: any proper intersection between segments near the crossing.
    const candidates = [];
    for (let ci = 0; ci < comps.length; ci++) {
      const pts = comps[ci];
      const n = pts.length;
      for (let s = 0; s < n; s++) {
        const proj = projectToSegment(pts[s], pts[(s + 1) % n], [c.x, c.y]);
        if (proj.dist <= CROSS_TOL) candidates.push({ ci, s });
      }
    }
    let best = null;
    for (let x = 0; x < candidates.length; x++) {
      for (let y = x + 1; y < candidates.length; y++) {
        const p = candidates[x];
        const q = candidates[y];
        if (adjacentSameComp(p.ci, p.s, q.ci, q.s)) continue;
        const [a1, b1] = segEnds(p.ci, p.s);
        const [a2, b2] = segEnds(q.ci, q.s);
        const hit = segmentIntersection(a1, b1, a2, b2);
        if (!hit) continue;
        const d = Math.hypot(hit.x - c.x, hit.y - c.y);
        if (d > CROSS_TOL) continue;
        if (!best || d < best.d) best = { d, p, q, hit };
      }
    }
    if (best) {
      cutsByComp[best.p.ci].push({ seg: best.p.s, t: best.hit.t, cross: i });
      cutsByComp[best.q.ci].push({ seg: best.q.s, t: best.hit.u, cross: i });
    }
    // Tier 3: no cut — the crossing sits on a shared polyline vertex; the
    // marking pass below will find it.
  });
  for (const list of cutsByComp)
    list.sort((p, q) => p.seg - q.seg || p.t - q.t);

  // Walk each component, inserting interior cuts, then close the loop.
  for (let c = 0; c < comps.length; c++) {
    const pts = comps[c];
    const n = pts.length;
    const cuts = cutsByComp[c];
    let ci = 0;
    const walk = [];
    for (let s = 0; s < n; s++) {
      walk.push(vertexAt(pts[s][0], pts[s][1]));
      while (ci < cuts.length && cuts[ci].seg === s) {
        const cut = cuts[ci];
        let v;
        if (cut.cross >= 0 && crossVertex[cut.cross] >= 0) {
          v = vertices[crossVertex[cut.cross]]; // both cuts of a pair merge
        } else {
          const t = cut.t;
          const a = pts[s];
          const b = pts[(s + 1) % n];
          v = vertexAt(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
        }
        if (cut.cross >= 0 && crossVertex[cut.cross] < 0)
          crossVertex[cut.cross] = v.id;
        walk.push(v);
        ci++;
      }
    }
    for (let k = 0; k < walk.length; k++)
      addEdge(walk[k], walk[(k + 1) % walk.length], c);
  }

  // Mark crossing vertices that got no cut (crossings sitting exactly on a
  // shared polyline vertex): nearest vertex within a small tolerance.
  for (let i = 0; i < crossings.length; i++) {
    if (crossVertex[i] >= 0) {
      vertices[crossVertex[i]].crossing = true;
      continue;
    }
    const c = crossings[i];
    let best = null;
    let bestD = 0.06;
    for (const v of vertices) {
      const d = Math.hypot(v.x - c.x, v.y - c.y);
      if (d < bestD) {
        bestD = d;
        best = v;
      }
    }
    if (best) {
      best.crossing = true;
      crossVertex[i] = best.id;
    }
  }

  // Half-edge fans, sorted by departure angle. dir: +1 when leaving along
  // the component orientation, -1 when the orientation arrives at the vertex.
  for (const v of vertices) {
    for (const e of v.incident) {
      const other = e.v0 === v ? e.v1 : e.v0;
      v.out.push({
        edge: e,
        to: other,
        angle: angleOf([other.x - v.x, other.y - v.y]),
        dir: e.v0 === v ? 1 : -1,
        rev: null,
      });
    }
    v.out.sort((p, q) => p.angle - q.angle);
  }
  for (const v of vertices) {
    for (const h of v.out) {
      h.rev = h.to.out.find((o) => o.edge === h.edge && o.to === v) ?? null;
    }
  }

  return { vertices, edges, crossVertex };
}

/**
 * Face traversal: from a half-edge (u->v), continue with the outgoing
 * half-edge at v whose angle is the largest strictly below the reverse
 * direction. Every half-edge lands in exactly one face boundary; interior
 * faces come out counter-clockwise.
 */
function traverseFaces(structure) {
  const { vertices } = structure;
  const seen = new Set();
  const faces = [];
  for (const v of vertices) {
    for (const h0 of v.out) {
      const startKey = `${h0.edge.id}>${h0.to.id}`;
      if (seen.has(startKey)) continue;
      const boundary = [];
      let h = h0;
      while (h) {
        const key = `${h.edge.id}>${h.to.id}`;
        if (seen.has(key)) break;
        seen.add(key);
        boundary.push(h);
        const head = h.to;
        const tail = h.edge.v0 === head ? h.edge.v1 : h.edge.v0;
        const thetaIn = angleOf([tail.x - head.x, tail.y - head.y]);
        let next = null;
        for (const o of head.out) {
          if (o.angle < thetaIn - 1e-9 && (!next || o.angle > next.angle))
            next = o;
        }
        if (!next) next = head.out[head.out.length - 1];
        h = next;
      }
      if (boundary.length) faces.push(boundary);
    }
  }
  return faces;
}

/**
 * The two collinear strand passes through a crossing vertex, as index pairs
 * into v.out. Returns null when the geometry is degenerate (not exactly four
 * half-edges, or strands not cleanly collinear — near-tangent crossings).
 */
function crossingPasses(v) {
  if (v.out.length !== 4) return null;
  const angles = v.out.map((h) => h.angle);
  const used = new Set();
  const passes = [];
  for (let i = 0; i < 4; i++) {
    if (used.has(i)) continue;
    let partner = -1;
    let best = Infinity;
    for (let j = i + 1; j < 4; j++) {
      if (used.has(j)) continue;
      let diff = Math.abs(angles[i] - angles[j]);
      if (diff > PI) diff = TAU - diff;
      const off = Math.abs(diff - PI);
      if (off < best) {
        best = off;
        partner = j;
      }
    }
    if (partner < 0 || best > 0.5) return null;
    used.add(i);
    used.add(partner);
    passes.push([i, partner]);
  }
  return passes;
}

/**
 * Crossing signs from the diagram's over/under data: the sign of the rotation
 * from the under strand's direction to the over strand's (calibrated against
 * braid generator signs: σ_i > 0 ⇔ sign +1). Works for braids and drawings
 * alike — drawings store real over/under endpoints even though their saved
 * `sign` field is a placeholder.
 * @returns {Map<number, number>|null} vertex id -> +1/-1, null if degenerate
 */
function crossingSigns(structure, diagram) {
  const signs = new Map();
  const crossings = Array.isArray(diagram.crossings) ? diagram.crossings : [];
  const dirAt = (ep) => {
    const comp = diagram.components[ep.comp];
    if (!comp) return null;
    const pts = comp.display ?? comp.points;
    const n = pts.length;
    const a = pts[ep.pointIndex % n];
    const b = pts[(ep.pointIndex + 1) % n];
    return Math.atan2(b[1] - a[1], b[0] - a[0]);
  };
  for (let i = 0; i < crossings.length; i++) {
    const vId = structure.crossVertex[i];
    const c = crossings[i];
    if (vId < 0 || !c.over || !c.under) return null;
    const to = dirAt(c.over);
    const tu = dirAt(c.under);
    if (to === null || tu === null) return null;
    const s = Math.sin(to - tu);
    if (Math.abs(s) < 1e-9) return null; // tangent crossing — ill-defined sign
    signs.set(vId, s > 0 ? 1 : -1);
  }
  return signs;
}

/**
 * Seifert circles: orientation-preserving smoothing at every crossing pairs
 * the incoming half-edge of one strand with the outgoing half-edge of the
 * other. Following those transitions around the diagram gives closed loops;
 * their number is the count of Seifert circles.
 */
function seifertCircles(structure) {
  const { vertices } = structure;
  const info = new Map();
  for (const v of vertices) {
    if (!v.crossing) continue;
    const passes = crossingPasses(v);
    if (!passes) return null;
    info.set(
      v.id,
      passes.map(([i, j]) => {
        const halves = [v.out[i], v.out[j]];
        return {
          arrival: halves.find((h) => h.dir === -1),
          departure: halves.find((h) => h.dir === 1),
        };
      }),
    );
  }
  if (!info.size) return 0;

  const pairedDeparture = (vId, edge) => {
    const passes = info.get(vId);
    const mine = passes.find(
      (p) => p.arrival.edge === edge || p.departure.edge === edge,
    );
    const other = passes.find((p) => p !== mine);
    return other.departure;
  };

  const visited = new Set();
  let circles = 0;
  for (const [vId, passes] of info) {
    for (const { arrival } of passes) {
      const startKey = `${vId}:${arrival.edge.id}`;
      if (visited.has(startKey)) continue;
      circles++;
      let curV = vId;
      let curEdge = arrival.edge;
      let guard = 0;
      while (!visited.has(`${curV}:${curEdge.id}`)) {
        if (guard++ > 1000000) return null;
        visited.add(`${curV}:${curEdge.id}`);
        const dep = pairedDeparture(curV, curEdge);
        let w = dep.to;
        let travel = dep.edge;
        while (!w.crossing) {
          const other = w.incident.find((e) => e !== travel);
          if (!other) return null;
          travel = other;
          w = other.v0 === w ? other.v1 : other.v0;
        }
        curV = w.id;
        curEdge = travel;
      }
    }
  }
  return circles;
}

/** Exact integer determinant via fraction-free Bareiss elimination. */
function detBareiss(rows) {
  const n = rows.length;
  if (n === 0) return 1;
  const A = rows.map((r) => [...r]);
  let sign = 1;
  let prev = 1;
  for (let k = 0; k < n - 1; k++) {
    if (A[k][k] === 0) {
      let swap = -1;
      for (let r = k + 1; r < n; r++) {
        if (A[r][k] !== 0) {
          swap = r;
          break;
        }
      }
      if (swap === -1) return 0;
      [A[k], A[swap]] = [A[swap], A[k]];
      sign = -sign;
    }
    for (let i = k + 1; i < n; i++) {
      for (let j = k + 1; j < n; j++) {
        A[i][j] = (A[i][j] * A[k][k] - A[i][k] * A[k][j]) / prev;
      }
    }
    prev = A[k][k];
  }
  return sign * A[n - 1][n - 1];
}

/**
 * Determinant from the Tait graph of one checkerboard colour class:
 * vertices = regions of the class, one edge per crossing shared by two
 * regions (a crossing whose two same-colour quadrants lie in one face is a
 * loop — loops are ignored, they never appear in spanning trees). The
 * determinant is the reduced Laplacian minor, computed exactly. For a
 * connected Tait graph all cofactors agree; otherwise the value is
 * ambiguous and null is returned.
 */
function taitDeterminant(regions) {
  const n = regions.length;
  if (n === 0) return 0;
  const G = Array.from({ length: n }, () => Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    let degree = 0;
    for (const v of regions[i].crossings) {
      let partners = 0;
      for (let j = 0; j < n; j++) {
        if (j !== i && regions[j].crossings.has(v)) partners++;
      }
      if (partners > 0) degree++;
    }
    G[i][i] = degree;
    for (let j = i + 1; j < n; j++) {
      let shared = 0;
      for (const v of regions[i].crossings) {
        if (regions[j].crossings.has(v)) shared++;
      }
      G[i][j] = G[j][i] = -shared;
    }
  }
  const cofactors = [];
  for (let drop = 0; drop < n; drop++) {
    const sub = G.filter((_, i) => i !== drop).map((row) =>
      row.filter((_, j) => j !== drop),
    );
    cofactors.push(Math.abs(detBareiss(sub)));
  }
  return cofactors.every((c) => c === cofactors[0]) ? cofactors[0] : null;
}

/**
 * A diagram is alternating when travelling along each component the
 * crossings alternate over/under. The Tait-graph determinant formula
 * requires alternation; non-alternating diagrams get no determinant.
 */
function isAlternating(diagram) {
  const crossings = Array.isArray(diagram.crossings) ? diagram.crossings : [];
  if (!crossings.length) return true;
  const visits = diagram.components.map(() => []);
  for (const c of crossings) {
    for (const [ep, isOver] of [
      [c.over, true],
      [c.under, false],
    ]) {
      if (!ep || !Number.isInteger(ep.comp)) continue;
      if (ep.comp < 0 || ep.comp >= visits.length) continue;
      visits[ep.comp].push({ at: ep.pointIndex, isOver });
    }
  }
  for (const list of visits) {
    if (list.length < 2) continue;
    list.sort((a, b) => a.at - b.at);
    for (let i = 0; i < list.length; i++) {
      if (list[(i + 1) % list.length].isOver === list[i].isOver) return false;
    }
  }
  return true;
}

export { isAlternating };

/**
 * All invariants of a diagram, computed from its planar geometry.
 *
 * @param {object} diagram  components (+ optional display curves) and crossings
 * @returns {{components:number, crossings:number, writhe:number,
 *   determinant:number|null, seifertCircles:number|null, genus:number|null,
 *   linkings:(number|null)[][], notes:string[]}}
 */
export function diagramStats(diagram) {
  // Keep the original component order: crossing endpoints index into it.
  const comps = diagram.components.map((c) => c.display ?? c.points);
  const crossings = Array.isArray(diagram.crossings) ? diagram.crossings : [];
  const structure = buildStructure(comps, crossings);
  const faces = traverseFaces(structure);
  const signs = crossingSigns(structure, diagram);

  const notes = [];
  let writhe = 0;
  if (signs) {
    for (const s of signs.values()) writhe += s;
  } else {
    notes.push("degenerate crossing geometry — signs unavailable");
  }

  // Linking numbers between components: half the signed crossing sum.
  const linkings = comps.map(() => Array(comps.length).fill(0));
  if (signs) {
    crossings.forEach((c, i) => {
      const vId = structure.crossVertex[i];
      if (vId < 0) return;
      const a = c.over?.comp;
      const b = c.under?.comp;
      if (!Number.isInteger(a) || !Number.isInteger(b) || a === b) return;
      if (a < 0 || b < 0 || a >= comps.length || b >= comps.length) return;
      const s = signs.get(vId) ?? 0;
      linkings[a][b] += s / 2;
      linkings[b][a] += s / 2;
    });
  }

  // Checkerboard colouring: faces sharing an edge get opposite colours.
  const faceOfEdge = new Map();
  faces.forEach((boundary, fi) => {
    for (const h of boundary) {
      const arr = faceOfEdge.get(h.edge.id);
      if (arr) arr.push(fi);
      else faceOfEdge.set(h.edge.id, [fi]);
    }
  });
  const color = Array(faces.length).fill(-1);
  for (let f = 0; f < faces.length; f++) {
    if (color[f] !== -1) continue;
    color[f] = 0;
    const queue = [f];
    while (queue.length) {
      const cur = queue.pop();
      for (const h of faces[cur]) {
        const sides = faceOfEdge.get(h.edge.id);
        if (!sides) continue;
        for (const fi of sides) {
          if (fi !== cur && color[fi] === -1) {
            color[fi] = 1 - color[cur];
            queue.push(fi);
          }
        }
      }
    }
  }

  // Determinant and genus are knot invariants of a one-component diagram;
  // links report linking numbers instead. The determinant needs an
  // alternating diagram (Tait-graph Laplacian minor).
  const crossingsCount = crossings.length;
  const isLink = comps.length > 1;
  let determinant = null;
  if (isLink) {
    if (crossingsCount > 0) notes.push("link — determinant not computed");
  } else if (crossingsCount === 0) {
    determinant = 1;
  } else if (!isAlternating(diagram)) {
    notes.push("non-alternating diagram — determinant not computed");
  } else {
    const buildRegions = (classColor) =>
      faces
        .map((boundary, fi) => ({ fi, boundary }))
        .filter((r) => color[r.fi] === classColor)
        .map((r) => {
          const ids = new Set();
          for (const h of r.boundary) {
            if (h.to.crossing) ids.add(h.to.id);
          }
          return { crossings: ids };
        });
    const regions0 = buildRegions(0);
    const regions1 = buildRegions(1);
    const pick = regions0.length <= regions1.length ? regions0 : regions1;
    determinant = taitDeterminant(pick);
    if (determinant === null)
      notes.push("Tait graph degenerate — determinant uncertain");
  }

  // Seifert circles; the genus formula (1 − χ)/2 applies to one-component
  // diagrams (a link's Seifert surface may be disconnected). A crossing-less
  // diagram needs no smoothing: each component is already one circle.
  const s =
    crossingsCount === 0
      ? comps.length
      : signs
        ? seifertCircles(structure)
        : null;
  let genus = null;
  if (typeof s === "number" && !isLink) {
    const g = (1 - (s - crossingsCount)) / 2;
    if (Number.isInteger(g) && g >= 0) genus = g;
    else notes.push("Seifert surface genus not integral — check diagram");
  }

  return {
    components: comps.length,
    crossings: crossingsCount,
    writhe,
    determinant,
    seifertCircles: s,
    genus,
    linkings: linkings.map((row) =>
      row.map((v) => (Number.isInteger(v) ? v : null)),
    ),
    notes,
  };
}
