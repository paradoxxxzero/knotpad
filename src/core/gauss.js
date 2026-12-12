// Gauss code input: parser and planar diagram reconstruction.
//
// A Gauss code lists the crossings each component visits along the strand:
// "+k" means the component passes over crossing k, "-k" means under (the
// usual convention). Every crossing is visited exactly twice — once over,
// once under. Links write one braced list per component; a single-component
// code may drop the braces.
//
// Square brackets are not part of the syntax: the input mode (braid word or
// Gauss code) decides which notation the text is read as. Brackets are still
// stripped when present, so codes pasted from references keep working.
//
// Unlike a braid word, a Gauss code carries no embedding, so one has to be
// rebuilt. The code determines the 4-regular projection graph (vertices =
// crossings, edges = the strand arcs between consecutive visits) and the
// strand pairing at each vertex, but not the cyclic order of the four
// half-edges around each crossing nor the geometry. Both are searched for:
// the two smooth-strand rotations per crossing are enumerated until a
// planar one is found (face traversal + Euler characteristic per graph
// component), and the chosen rotation is realized by placing the crossings
// and routing every arc as a Bézier whose end tangents follow the rotation.
//
// Two realizations are tried, fastest first. The primary one seeds a Tutte
// (harmonic barycentric) embedding — a face of the rotation system on a
// circle, every other crossing at the mean of its neighbours — and routes
// the arcs with the rotation's antipodal ray structure, no force pass: the
// seed geometry is already close to a planar embedding, so for standard
// tables the arcs route cleanly in milliseconds. The fallback relaxes the
// same seeds with a soft force pass, and last resort places the crossings
// on a circle and lets the force pass spread them, failed layouts
// warm-starting the next try. Every candidate is verified crossing-free
// before being returned.
//
// The code cannot determine handedness — a diagram and its mirror image
// carry the same code — so one realization is chosen deterministically
// (preferring all-positive crossings) and the UI says so.

const TAU = Math.PI * 2;
// Crossing angle between the two strands at a crossing.
const CROSSING_ANGLE = Math.PI / 2;
// Static routing tries a few spreads: a wider crossing angle sometimes
// clears a tight neighbourhood the right-angle default cannot.
const SEED_ANGLES = [CROSSING_ANGLE, 1.2, 2.0];
// Default cap for typed input: the rotation search is exponential in the
// crossing count below the uniform-first threshold. Trusted table codes
// (library presets, import scripts) parse with a larger maxCrossings option.
const MAX_CROSSINGS = 16;
// Cap for the imported tables: trusted data may run past the typed-input
// cap — the torus knot table reaches 36 crossings.
export const TABLE_MAX_CROSSINGS = 48;

// ---------------------------------------------------------------- parsing

// Legacy discriminator: links saved before the notation toggle encoded a
// Gauss code by wrapping it in square brackets. Used only to restore such
// links; live input carries the mode explicitly.
export function isGaussText(raw) {
  for (const c of String(raw ?? "")) {
    if (/\s/.test(c)) continue;
    return c === "[";
  }
  return false;
}

const incomplete = (hint) => ({
  state: "incomplete",
  tokens: [],
  error: null,
  hint,
});
const invalid = (error) => ({
  state: "invalid",
  tokens: [],
  error,
  hint: null,
});

/**
 * Parse a Gauss code. Returns the same three states as parseBraid so the UI
 * can distinguish "still typing" from "definitely wrong". Without a closing
 * bracket there is no structural signal that the code is complete, so a code
 * that is merely missing a visit reports as incomplete — appending crossings
 * can still fix it — while everything definitely wrong reports as invalid.
 * @param {string} raw
 * @param {{maxCrossings?: number}} [opts] trusted callers may raise the
 *   crossing cap above the typed-input default
 */
export function parseGauss(raw, opts = {}) {
  const text = String(raw ?? "")
    .trim()
    .replace(/[[\]]/g, "")
    .replace(/−/g, "-"); // unicode minus pasted from references
  const body = text.trim();
  if (!body) return incomplete("Type a Gauss code, e.g. -1, 3, -2, 1, -3, 2");

  // Split into top-level groups. Braced groups are components; with no
  // braces at all the whole body is one flat component list.
  const hasBrace = body.includes("{") || body.includes("}");
  const groups = [];
  let unclosedBrace = false;
  if (!hasBrace) {
    groups.push(body);
  } else {
    let depth = 0;
    let cur = "";
    let between = "";
    for (const ch of body) {
      if (ch === "{") {
        depth++;
        if (depth === 1) {
          cur = "";
          continue;
        }
      } else if (ch === "}") {
        depth--;
        if (depth === 0) {
          groups.push(cur);
          cur = "";
          continue;
        }
      }
      if (depth === 0) between += ch;
      else cur += ch;
    }
    if (depth > 0) {
      unclosedBrace = true;
      groups.push(cur);
    }
    const stray = between.replace(/[,\s]/g, "");
    if (stray)
      return invalid(`Unexpected “${stray}” outside braces — wrap it in { }`);
  }

  const comps = [];
  for (const list of groups) {
    const entries = [];
    const toks = list.split(/[,\s]+/).filter(Boolean);
    for (let ti = 0; ti < toks.length; ti++) {
      const tok = toks[ti];
      const m = /^([+-]?)(\d+)$/.exec(tok);
      if (m) {
        const value = Number(m[2]);
        if (value < 1) return invalid("Crossing numbers start at 1");
        entries.push({ cross: value, sign: m[1] === "-" ? -1 : 1 });
        continue;
      }
      // A bare sign at the very end is a token still being typed.
      if (/^[+-]$/.test(tok) && ti === toks.length - 1)
        return incomplete("Need a crossing number after the sign");
      return invalid(`“${tok}” is not a signed crossing number`);
    }
    comps.push(entries);
  }
  if (!comps.length) return incomplete("Keep typing…");
  if (unclosedBrace) return incomplete("Need } to close the component");

  // Renumber crossings by first visit so the code's own numbering does not
  // matter, then check the visit pattern.
  const renumber = new Map();
  for (const list of comps)
    for (const e of list)
      if (!renumber.has(e.cross)) renumber.set(e.cross, renumber.size + 1);
  for (const list of comps)
    for (const e of list) e.cross = renumber.get(e.cross);

  const problem = validateComps(comps);
  if (problem)
    return problem.level === "incomplete"
      ? incomplete(problem.message)
      : invalid(problem.message);

  const maxCrossings = opts.maxCrossings ?? MAX_CROSSINGS;
  if (renumber.size > maxCrossings)
    return invalid(`Too many crossings (max ${maxCrossings}) for a Gauss code`);

  // The code must admit a planar smooth-strand embedding: enumerate the
  // rotation assignments (exponential, but capped by MAX_CROSSINGS) and
  // report when none of them realizes a plane diagram.
  if (!pickRotation(buildGraph(comps)))
    return invalid(
      "No planar diagram realizes this code — the over/under pattern is not knot-like",
    );
  return { state: "ok", tokens: comps, error: null, hint: null };
}

/**
 * Structural checks shared by the parser and the diagram builder: every
 * crossing visited exactly twice (once over, once under), and no component
 * visiting the same crossing twice in a row (a curl — a loop edge based at
 * the crossing, which Reidemeister I removes and the layout cannot draw).
 * A code that is merely missing a visit reports as incomplete — appending
 * crossings can still fix it — while everything else that is wrong is
 * definitely invalid.
 * @param {Array<Array<{cross:number, sign:number}>>} comps
 * @returns {{level: "incomplete"|"invalid", message: string}|null}
 */
function validateComps(comps) {
  const visits = new Map();
  for (const list of comps)
    for (const e of list) {
      if (!visits.has(e.cross)) visits.set(e.cross, []);
      visits.get(e.cross).push(e.sign);
    }
  for (const [cross, signs] of visits) {
    if (signs.length > 2)
      return {
        level: "invalid",
        message: `Crossing ${cross} is visited ${signs.length} times`,
      };
    if (signs.length === 2 && signs[0] === signs[1])
      return {
        level: "invalid",
        message: `Crossing ${cross} needs one over and one under visit`,
      };
    if (signs.length === 1)
      return {
        level: "incomplete",
        message: `Crossing ${cross} is visited once — needs two`,
      };
  }
  for (const list of comps)
    for (let p = 0; p < list.length; p++)
      if (list[p].cross === list[(p + 1) % list.length].cross)
        return {
          level: "invalid",
          message: `Crossing ${list[p].cross} is visited twice in a row — untwist that curl (Reidemeister I) first`,
        };
  return null;
}

// ---------------------------------------------------------------- graph

/**
 * Projection graph of the code: vertices = crossings, edges = strand arcs.
 * Each edge carries the visit it leaves and the visit it arrives at; each
 * visit contributes an incoming and an outgoing half-edge at its vertex.
 */
function buildGraph(comps) {
  const visits = [];
  comps.forEach((list, ci) =>
    list.forEach((e, pos) =>
      visits.push({
        comp: ci,
        cross: e.cross,
        sign: e.sign,
        pos,
        len: list.length,
      }),
    ),
  );
  const vertexOf = new Map();
  for (const v of visits) {
    if (!vertexOf.has(v.cross)) vertexOf.set(v.cross, vertexOf.size);
    v.vertex = vertexOf.get(v.cross);
  }
  const visitAt = (ci, pos) =>
    visits.find((v) => v.comp === ci && v.pos === pos);
  const edges = [];
  for (const v of visits) {
    const next = visitAt(v.comp, (v.pos + 1) % v.len);
    v.outEdge = edges.length;
    edges.push({ from: v, to: next });
  }
  for (const v of visits)
    v.inEdge = visitAt(v.comp, (v.pos - 1 + v.len) % v.len).outEdge;

  // Half-edge ids: "<edge>:out" at the leaving visit's vertex, "<edge>:in"
  // at the arriving visit's vertex.
  const halfEdges = [];
  edges.forEach((e, ei) => {
    halfEdges.push({
      id: `${ei}:out`,
      edge: ei,
      vertex: e.from.vertex,
      role: "out",
    });
    halfEdges.push({
      id: `${ei}:in`,
      edge: ei,
      vertex: e.to.vertex,
      role: "in",
    });
  });

  const vertices = [];
  const overAt = new Map();
  const underAt = new Map();
  for (const v of visits) (v.sign > 0 ? overAt : underAt).set(v.vertex, v);
  for (let k = 0; k < vertexOf.size; k++) {
    const O = overAt.get(k);
    const U = underAt.get(k);
    if (!O || !U) throw new Error("internal: crossing without both visits");
    const he = [
      `${U.inEdge}:in`,
      `${U.outEdge}:out`,
      `${O.inEdge}:in`,
      `${O.outEdge}:out`,
    ];
    if (new Set(he).size !== 4)
      throw new Error(`degenerate crossing at vertex ${k}`);
    vertices.push({
      k,
      O,
      U,
      uIn: he[0],
      uOut: he[1],
      oIn: he[2],
      oOut: he[3],
    });
  }
  return { comps, visits, edges, halfEdges, vertices };
}

// ------------------------------------------------- rotations and planarity

// Smooth strands: each strand's incoming and outgoing half-edge are opposite
// rays, so the rotation at a crossing is the interleaving of two opposite
// pairs — two choices per crossing, which double as the crossing sign.
// eps +1: CCW [uIn, oIn, uOut, oOut]; eps -1: CCW [uIn, oOut, uOut, oIn].
// `angle` is the gap between consecutive rays: the rotation system fixes
// only the cyclic order, so the layout may spread the rays with any angle
// in (0, π) — per-seed variety helps tangled codes find a routing.
function baseOffsets(vertex, eps, angle = CROSSING_ANGLE) {
  if (eps[vertex.k] > 0)
    return {
      [vertex.uIn]: 0,
      [vertex.oIn]: angle,
      [vertex.uOut]: Math.PI,
      [vertex.oOut]: angle + Math.PI,
    };
  return {
    [vertex.uIn]: 0,
    [vertex.oOut]: angle,
    [vertex.uOut]: Math.PI,
    [vertex.oIn]: angle + Math.PI,
  };
}

// Face orbits of a rotation system: from a directed edge traversal, continue
// with the half-edge at the head that immediately precedes the arriving
// half-edge in counter-clockwise order. Loops work because the arriving end
// of a loop edge is a distinct half-edge at the same vertex.
function faceOrbits(G, rotations) {
  const { edges, vertices } = G;
  const rotPos = new Map();
  vertices.forEach((v, k) =>
    rotations[k].forEach((he, i) => rotPos.set(he, { k, i })),
  );
  const pred = (heId, k) => {
    const { i } = rotPos.get(heId);
    return rotations[k][(i + 3) % 4];
  };
  const seen = new Set();
  const faces = [];
  for (let ei = 0; ei < edges.length; ei++)
    for (const dir of [1, -1]) {
      if (seen.has(`${ei}:${dir}`)) continue;
      const boundary = [];
      let curEi = ei;
      let curDir = dir;
      while (!seen.has(`${curEi}:${curDir}`)) {
        seen.add(`${curEi}:${curDir}`);
        boundary.push([curEi, curDir]);
        const e = edges[curEi];
        const arriveHe = curDir === 1 ? `${curEi}:in` : `${curEi}:out`;
        const head = curDir === 1 ? e.to.vertex : e.from.vertex;
        const nextHe = pred(arriveHe, head);
        const [nextEi, role] = nextHe.split(":");
        curEi = Number(nextEi);
        curDir = role === "out" ? 1 : -1;
      }
      faces.push(boundary);
    }
  return faces;
}

// A rotation system embeds in the plane when every connected component of
// the graph thickens to a sphere: V - E + F = 2 per component.
function planarRotation(G, eps) {
  const rotations = G.vertices.map((v) => orderFor(v, eps));
  const faces = faceOrbits(G, rotations);
  const parent = G.vertices.map((_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  for (const e of G.edges) {
    const a = find(e.from.vertex);
    const b = find(e.to.vertex);
    if (a !== b) parent[a] = b;
  }
  const compOf = new Map();
  G.vertices.forEach((v) => compOf.set(v.k, find(v.k)));
  const perComp = new Map();
  for (const v of G.vertices) {
    const root = compOf.get(v.k);
    if (!perComp.has(root)) perComp.set(root, { V: 0, E: 0, F: 0 });
    perComp.get(root).V++;
  }
  for (const e of G.edges) perComp.get(compOf.get(e.from.vertex)).E++;
  for (const boundary of faces) {
    const e = G.edges[boundary[0][0]];
    perComp.get(compOf.get(e.from.vertex)).F++;
  }
  for (const { V, E, F } of perComp.values())
    if ((2 - (V - E + F)) / 2 !== 0) return null;
  return { rotations, faces };
}

function orderFor(vertex, eps) {
  const { uIn, uOut, oIn, oOut } = vertex;
  return eps[vertex.k] > 0 ? [uIn, oIn, uOut, oOut] : [uIn, oOut, uOut, oIn];
}

// Planar rotations in preference order: the all-positive one first (the
// trefoil code then realizes as the right-handed trefoil), then masks
// scanning downward. A Gauss code cannot determine handedness, so mirror
// realizations are equally valid — callers may try several.
//
// The mask scan is 2^n, and its 1 << n shift wraps past 30 crossings.
// Beyond the sizes any shipped table reaches (the links go to 11), the
// search therefore tries the two uniform rotations first — the torus
// table's codes all realize under one of them — and only then sweeps the
// remaining masks under a fixed budget. At n ≤ 16 the sweep covers the
// whole space anyway, so those sizes only pay reordering; past it, the
// budget caps the worst case.
const UNIFORM_FIRST_FROM = 12;
const SCAN_BUDGET = 1 << 16;

function planarRotations(G, limit) {
  const n = G.vertices.length;
  const out = [];
  const tryEps = (eps) => {
    if (out.length >= limit) return;
    const rot = planarRotation(G, eps);
    if (rot) out.push({ eps, ...rot });
  };
  if (n >= UNIFORM_FIRST_FROM) {
    tryEps(new Array(n).fill(1));
    tryEps(new Array(n).fill(-1));
    for (let idx = 1; idx < SCAN_BUDGET && out.length < limit; idx++) {
      const eps = [];
      for (let k = 0; k < n; k++)
        eps.push(Math.floor(idx / 2 ** k) % 2 ? 1 : -1);
      tryEps(eps);
    }
    return out;
  }
  for (let mask = (1 << n) - 1; mask >= 0 && out.length < limit; mask--) {
    const eps = [];
    for (let k = 0; k < n; k++) eps.push(mask & (1 << k) ? 1 : -1);
    const rot = planarRotation(G, eps);
    if (rot) out.push({ eps, ...rot });
  }
  return out;
}

function pickRotation(G) {
  return planarRotations(G, 1)[0] ?? null;
}

// ------------------------------------------------------- geometric layout

/**
 * Place the crossings and route the arcs. Vertices start on a circle (or at
 * `initPos`, e.g. a Tutte seed, when given); a force pass aligns each vertex
 * frame with its neighbours, spreads vertices and pushes close arcs apart.
 * Arcs are cubic Béziers leaving each vertex along the rotation's ray, so
 * strands pass smoothly through crossings.
 */
function layout(G, eps, seed, warm = null, initPos = null, roundness = 1) {
  const n = G.vertices.length;
  const edges = G.edges.map((e, ei) => ({
    ei,
    u: e.from.vertex,
    v: e.to.vertex,
    fromHe: `${ei}:out`,
    toHe: `${ei}:in`,
  }));
  // Math.imul keeps the LCG multiply in exact 32-bit range — a plain *
  // overflows 2^53 and the rounding would erase the low bits.
  let s = Math.imul(seed, 2654435761);
  const rnd = () => {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  // Per-seed crossing angle (see baseOffsets): variety helps tangled codes.
  const angle = 0.7 + 1.7 * rnd();
  const offsets = G.vertices.map((v) => baseOffsets(v, eps, angle));
  const pos = [];
  for (let k = 0; k < n; k++) {
    if (warm) {
      // Iterated local search: start from a perturbed previous layout —
      // failed layouts are usually one stray crossing away from a good one.
      pos.push([
        warm.pos[k][0] + (rnd() - 0.5) * 0.5,
        warm.pos[k][1] + (rnd() - 0.5) * 0.5,
      ]);
    } else if (initPos) {
      pos.push([initPos[k][0], initPos[k][1]]);
    } else {
      const a = (TAU * k) / n + (rnd() - 0.5) * 0.9;
      const r = 1.3 + 0.9 * rnd();
      pos.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
  }
  // Per-seed frame phases. A vertex whose half-edge rays see the same
  // neighbour directions from every side (tiny graphs, symmetric bundles)
  // has a vanishing alignment mean, so the seed picks its frame.
  const phases = G.vertices.map(() => rnd() * TAU);
  const theta = new Array(n).fill(0);
  const neighborOf = (heId) => {
    const [eiStr, role] = heId.split(":");
    const e = G.edges[Number(eiStr)];
    return role === "out" ? e.to.vertex : e.from.vertex;
  };
  const heAt = G.vertices.map(() => []);
  for (const h of G.halfEdges) heAt[h.vertex].push(h.id);

  const alignFrames = () => {
    for (let k = 0; k < n; k++) {
      let sx = 0;
      let sy = 0;
      for (const he of heAt[k]) {
        const nb = neighborOf(he);
        if (nb === k) continue;
        const beta = Math.atan2(pos[nb][1] - pos[k][1], pos[nb][0] - pos[k][0]);
        const a = beta - offsets[k][he];
        sx += Math.cos(a);
        sy += Math.sin(a);
      }
      const m = Math.hypot(sx, sy);
      theta[k] = m > 0.2 ? Math.atan2(sy, sx) : phases[k];
    }
  };
  // Per-seed Bézier control-length spread: different seeds route the arcs
  // with slightly different bulge, exploring different planar routings.
  // `roundness` scales the whole spread: small values route near-straight
  // arcs (angular, squared-off outlines), large values bulge the strands
  // into loopy sweeps. The planarity gates below still judge the actual
  // geometry, so a roundness the code cannot take still gets rejected.
  const cScale = edges.map(() => (0.28 + 0.44 * rnd()) * roundness);
  const arcPoints = (edge, samples) => {
    const p0 = pos[edge.u];
    const p3 = pos[edge.v];
    const r0 = theta[edge.u] + offsets[edge.u][edge.fromHe];
    const r3 = theta[edge.v] + offsets[edge.v][edge.toHe];
    const d = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]);
    const c = Math.max(0.12, d * cScale[edge.ei]);
    const c1 = [p0[0] + Math.cos(r0) * c, p0[1] + Math.sin(r0) * c];
    const c2 = [p3[0] + Math.cos(r3) * c, p3[1] + Math.sin(r3) * c];
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const mt = 1 - t;
      pts.push([
        mt ** 3 * p0[0] +
          3 * mt * mt * t * c1[0] +
          3 * mt * t * t * c2[0] +
          t ** 3 * p3[0],
        mt ** 3 * p0[1] +
          3 * mt * mt * t * c1[1] +
          3 * mt * t * t * c2[1] +
          t ** 3 * p3[1],
      ]);
    }
    return pts;
  };

  const ITERATIONS = n <= 6 ? 480 : 320;
  for (let iter = 0; iter < ITERATIONS; iter++) {
    alignFrames();
    const heat = 1 - iter / ITERATIONS;
    const step = 0.64 * heat + 0.032;
    const force = pos.map(() => [0, 0]);
    for (let a = 0; a < n; a++)
      for (let b = a + 1; b < n; b++) {
        const dx = pos[a][0] - pos[b][0];
        const dy = pos[a][1] - pos[b][1];
        const d2 = Math.max(dx * dx + dy * dy, 0.04);
        const d = Math.sqrt(d2);
        const f = 0.6 / d2;
        force[a][0] += (dx / d) * f;
        force[a][1] += (dy / d) * f;
        force[b][0] -= (dx / d) * f;
        force[b][1] -= (dy / d) * f;
      }
    for (const e of edges) {
      if (e.u === e.v) continue;
      const dx = pos[e.v][0] - pos[e.u][0];
      const dy = pos[e.v][1] - pos[e.u][1];
      const d = Math.max(Math.hypot(dx, dy), 0.05);
      const f = (d - 1.5) * 0.25;
      force[e.u][0] += (dx / d) * f;
      force[e.u][1] += (dy / d) * f;
      force[e.v][0] -= (dx / d) * f;
      force[e.v][1] -= (dy / d) * f;
    }
    const polys = edges.map((e) => arcPoints(e, 9));
    const W = 0.45;
    for (let i = 0; i < edges.length; i++)
      for (let j = i + 1; j < edges.length; j++) {
        const e1 = edges[i];
        const e2 = edges[j];
        // Arcs may meet at a shared vertex; anywhere else they must stay
        // apart. With one shared vertex the free endpoints get pushed too;
        // parallel arcs (both endpoints shared) rely on the vertex repulsion
        // and on the seed's frame phases to fan out.
        const shared = [e1.u, e1.v].filter((v) => v === e2.u || v === e2.v);
        if (shared.length === 2) continue;
        const free1 =
          shared.length === 1 ? (e1.u === shared[0] ? e1.v : e1.u) : e1.u;
        const free2 =
          shared.length === 1 ? (e2.u === shared[0] ? e2.v : e2.u) : e2.v;
        for (const p1 of polys[i])
          for (const p2 of polys[j]) {
            if (shared.length === 1) {
              // ignore samples hugging the vertex the two arcs meet at
              const sv = pos[shared[0]];
              if (
                Math.hypot(p1[0] - sv[0], p1[1] - sv[1]) < 0.25 ||
                Math.hypot(p2[0] - sv[0], p2[1] - sv[1]) < 0.25
              )
                continue;
            }
            const dx = p1[0] - p2[0];
            const dy = p1[1] - p2[1];
            const d2 = dx * dx + dy * dy;
            if (d2 > W * W || d2 < 1e-12) continue;
            const d = Math.sqrt(d2);
            const f = (W - d) * 1.0;
            force[free1][0] += (dx / d) * f;
            force[free1][1] += (dy / d) * f;
            force[free2][0] -= (dx / d) * f;
            force[free2][1] -= (dy / d) * f;
          }
      }
    for (let k = 0; k < n; k++) {
      pos[k][0] += force[k][0] * step;
      pos[k][1] += force[k][1] * step;
    }
  }
  alignFrames();
  return { pos, edges, offsets, theta, arcPoints };
}

// ---------------------------------------------------- Tutte seed embedding

// Deterministic RNG for the seeded search phases (same generator as layout).
function makeRng(seed) {
  let s = Math.imul(seed, 2654435761);
  return () => {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

// Vertex cycle of a face boundary walk: the vertices its directed edges
// start from, in order, without the closing repeat.
function faceCycle(G, boundary) {
  const verts = [];
  for (const [ei, dir] of boundary) {
    const e = G.edges[ei];
    const v = dir === 1 ? e.from.vertex : e.to.vertex;
    if (!verts.length || verts[verts.length - 1] !== v) verts.push(v);
  }
  if (verts.length > 1 && verts[0] === verts[verts.length - 1]) verts.pop();
  return verts;
}

// Distinct neighbour vertices of each vertex (parallel arcs share one).
function neighbourSets(G) {
  const nb = G.vertices.map(() => new Set());
  for (const e of G.edges) {
    nb[e.from.vertex].add(e.to.vertex);
    nb[e.to.vertex].add(e.from.vertex);
  }
  return nb.map((s) => [...s]);
}

// Vertices sharing a whole neighbour set — twins — converge onto one
// harmonic fixed point, so their graphs need the repulsion seeds. The check
// is one pass over the neighbour sets; graphs without twins pay nothing.
function hasTwins(G) {
  const nb = neighbourSets(G);
  for (let a = 0; a < nb.length; a++)
    for (let b = a + 1; b < nb.length; b++)
      if (
        nb[a].length === nb[b].length &&
        nb[a].every((x) => nb[b].includes(x))
      )
        return true;
  return false;
}

// Tutte (harmonic barycentric) seed for a rotation system: the vertex cycle
// of one face is placed on a circle (dirn picks its orientation) and every
// other vertex is pulled to the mean of its neighbours until the harmonic
// equations settle. For a 3-connected projection graph this is exactly the
// chosen planar embedding (Tutte's theorem), so routing the arcs on it
// usually stays crossing-free without any force pass. Twins — vertices
// with the same neighbour set, which digon faces and shared-crossing link
// graphs create — share one harmonic fixed point and would converge onto
// each other; a caller that passes repK > 0 adds a short-range push inside
// the solve that keeps close vertices apart, and the post-solve separation
// below is the backstop for any pair that still lands on top of each other.
// The default (repK = 0) is the plain harmonic seed every healthy graph
// gets.
function tutteInit(G, rot, boundary, dirn, rnd, repK = 0) {
  const nb = neighbourSets(G);
  const cycle = faceCycle(G, boundary);
  const cycleSet = new Set(cycle);
  const n = G.vertices.length;
  const pos = new Array(n).fill(null);
  cycle.forEach((v, i) => {
    const a = (dirn * TAU * i) / cycle.length + (rnd() - 0.5) * 0.06;
    pos[v] = [Math.cos(a) * 1.25, Math.sin(a) * 1.25];
  });
  for (let v = 0; v < n; v++)
    if (!pos[v]) pos[v] = [(rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.3];
  for (let it = 0; it < 800; it++) {
    let maxD = 0;
    for (let v = 0; v < n; v++) {
      if (cycleSet.has(v) || !nb[v].length) continue;
      let cx = 0;
      let cy = 0;
      for (const u of nb[v]) {
        cx += pos[u][0];
        cy += pos[u][1];
      }
      cx /= nb[v].length;
      cy /= nb[v].length;
      // Optional short-range repulsion inside the solve: twins — vertices
      // with the same neighbour set, which multi-edge-heavy link graphs are
      // full of — share one harmonic fixed point and would converge onto
      // each other, leaving their arcs to overlap. The push keeps close
      // vertices apart; callers that need the plain harmonic seed leave it
      // off so healthy graphs are untouched.
      if (repK > 0)
        for (let u = 0; u < n; u++) {
          if (u === v) continue;
          const dx = pos[v][0] - pos[u][0];
          const dy = pos[v][1] - pos[u][1];
          const d2 = dx * dx + dy * dy;
          if (d2 < 0.25 && d2 > 1e-12) {
            const d = Math.sqrt(d2);
            const f = repK * (0.5 - d);
            cx += (dx / d) * f;
            cy += (dy / d) * f;
          }
        }
      maxD = Math.max(maxD, Math.hypot(cx - pos[v][0], cy - pos[v][1]));
      pos[v] = [cx, cy];
    }
    if (maxD < 1e-9) break;
  }
  for (let pass = 0; pass < 4; pass++) {
    let moved = false;
    for (let a = 0; a < n; a++)
      for (let b = a + 1; b < n; b++) {
        if (Math.hypot(pos[b][0] - pos[a][0], pos[b][1] - pos[a][1]) > 1e-3)
          continue;
        moved = true;
        const mean = (v) => {
          if (!nb[v].length) return null;
          let mx = 0;
          let my = 0;
          for (const u of nb[v]) {
            mx += pos[u][0];
            my += pos[u][1];
          }
          return [mx / nb[v].length, my / nb[v].length];
        };
        const ma = mean(a);
        const mb = mean(b);
        let ax = 1;
        let ay = 0;
        if (ma && mb) {
          ax = mb[0] - ma[0];
          ay = mb[1] - ma[1];
          const l = Math.hypot(ax, ay);
          if (l < 1e-9) {
            ax = 1;
            ay = 0;
          } else {
            ax /= l;
            ay /= l;
          }
        }
        const px = -ay * 0.12 * (pass + 1);
        const py = ax * 0.12 * (pass + 1);
        pos[a] = [pos[a][0] - px, pos[a][1] - py];
        pos[b] = [pos[b][0] + px, pos[b][1] + py];
      }
    if (!moved) break;
  }
  const xs = pos.map((p) => p[0]);
  const ys = pos.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const ext = Math.max(
    Math.max(...xs) - Math.min(...xs),
    Math.max(...ys) - Math.min(...ys),
    1e-6,
  );
  const s = 2.6 / ext;
  return pos.map((p) => [(p[0] - cx) * s, (p[1] - cy) * s]);
}

// Crossings closer than this are indistinguishable in the drawing, and a
// Tutte seed can fold low-connectivity graphs onto a line where arcs run
// through other crossings — the stray-crossing gates only see hits inside
// arcs, not strands passing through a crossing point. Requiring the
// crossings to stay apart rejects those seeds outright.
const MIN_CROSS_SEP = 0.12;

function crossingsApart(pos) {
  for (let a = 0; a < pos.length; a++)
    for (let b = a + 1; b < pos.length; b++)
      if (
        Math.hypot(pos[b][0] - pos[a][0], pos[b][1] - pos[a][1]) < MIN_CROSS_SEP
      )
        return false;
  return true;
}

// Layout on a Tutte seed without any force pass: the arcs keep the
// rotation's antipodal ray structure (each strand passes straight through
// its crossing, so the drawn geometry carries the rotation's crossing
// signs and smooth-strand Seifert smoothing), with each vertex frame
// aligned once to the mean of its neighbour directions. The seed geometry
// is already close to a planar embedding, so the arcs usually route
// crossing-free as they are.
function seedLayout(G, eps, pos, angle = CROSSING_ANGLE, roundness = 1) {
  const n = G.vertices.length;
  const edges = G.edges.map((e, ei) => ({
    ei,
    u: e.from.vertex,
    v: e.to.vertex,
    fromHe: `${ei}:out`,
    toHe: `${ei}:in`,
  }));
  const offsets = G.vertices.map((v) => baseOffsets(v, eps, angle));
  const theta = new Array(n).fill(0);
  const neighborOf = (heId) => {
    const [eiStr, role] = heId.split(":");
    const e = G.edges[Number(eiStr)];
    return role === "out" ? e.to.vertex : e.from.vertex;
  };
  for (const v of G.vertices) {
    let sx = 0;
    let sy = 0;
    for (const h of G.halfEdges) {
      if (h.vertex !== v.k) continue;
      const nb = neighborOf(h.id);
      if (nb === v.k) continue;
      const beta = Math.atan2(
        pos[nb][1] - pos[v.k][1],
        pos[nb][0] - pos[v.k][0],
      );
      const a = beta - offsets[v.k][h.id];
      sx += Math.cos(a);
      sy += Math.sin(a);
    }
    if (Math.hypot(sx, sy) > 0.2) theta[v.k] = Math.atan2(sy, sx);
  }
  const cScale = 0.4 * roundness;
  const arcPoints = (edge, samples) => {
    const p0 = pos[edge.u];
    const p3 = pos[edge.v];
    const r0 = theta[edge.u] + offsets[edge.u][edge.fromHe];
    const r3 = theta[edge.v] + offsets[edge.v][edge.toHe];
    const d = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]);
    const c = Math.max(0.12, d * cScale);
    const c1 = [p0[0] + Math.cos(r0) * c, p0[1] + Math.sin(r0) * c];
    const c2 = [p3[0] + Math.cos(r3) * c, p3[1] + Math.sin(r3) * c];
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const mt = 1 - t;
      pts.push([
        mt ** 3 * p0[0] +
          3 * mt * mt * t * c1[0] +
          3 * mt * t * t * c2[0] +
          t ** 3 * p3[0],
        mt ** 3 * p0[1] +
          3 * mt * mt * t * c1[1] +
          3 * mt * t * t * c2[1] +
          t ** 3 * p3[1],
      ]);
    }
    return pts;
  };
  return { pos, edges, offsets, theta, arcPoints };
}

// Crossing-free check: dense samples of every arc; any two arcs may only
// meet at a vertex they share, and no arc may cross itself. Arcs sharing a
// vertex legitimately meet there, so hits within a small radius of a shared
// vertex are ignored — anywhere else a hit is a stray crossing that would
// change the embedding's face structure.
function verifyLayout(G, L, samples = 36) {
  const polys = L.edges.map((e) => L.arcPoints(e, samples));
  const hitPoint = (s1, s2) => {
    const d1 = [s1[1][0] - s1[0][0], s1[1][1] - s1[0][1]];
    const d2 = [s2[1][0] - s2[0][0], s2[1][1] - s2[0][1]];
    const denom = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(denom) < 1e-12) return null;
    const diff = [s2[0][0] - s1[0][0], s2[0][1] - s1[0][1]];
    const t = (diff[0] * d2[1] - diff[1] * d2[0]) / denom;
    const u = (diff[0] * d1[1] - diff[1] * d1[0]) / denom;
    if (t <= 0.02 || t >= 0.98 || u <= 0.02 || u >= 0.98) return null;
    return [s1[0][0] + d1[0] * t, s1[0][1] + d1[1] * t];
  };
  const segs = (pts) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) out.push([pts[i], pts[i + 1]]);
    return out;
  };
  const nearShared = (hit, e1, e2) => {
    for (const v of [e1.u, e1.v])
      if (
        (v === e2.u || v === e2.v) &&
        Math.hypot(hit[0] - L.pos[v][0], hit[1] - L.pos[v][1]) < 0.15
      )
        return true;
    return false;
  };
  for (let i = 0; i < polys.length; i++)
    for (let j = i + 1; j < polys.length; j++) {
      const e1 = L.edges[i];
      const e2 = L.edges[j];
      for (const s1 of segs(polys[i]))
        for (const s2 of segs(polys[j])) {
          const hit = hitPoint(s1, s2);
          if (hit && !nearShared(hit, e1, e2)) return false;
        }
    }
  for (const poly of polys) {
    const list = segs(poly);
    for (let a = 0; a < list.length; a++)
      for (let b = a + 2; b < list.length; b++)
        if (hitPoint(list[a], list[b])) return false;
  }
  return true;
}

// ------------------------------------------------------------ diagram build

const circlePoints = (cx, cy, r, samples = 96) =>
  Array.from({ length: samples }, (_, i) => [
    cx + r * Math.cos((TAU * i) / samples),
    cy + r * Math.sin((TAU * i) / samples),
  ]);

// How far an arc's end samples are snapped onto the rotation rays: exact
// strand directions at the crossing, small enough to barely cut the corner.
const RAY_SNAP = 0.07;

// Component polylines: crossing points as vertices, arc samples between
// consecutive visits, exactly in code order. The first and last sample of
// every arc are snapped onto the rotation rays, so the strand directions
// read off the polyline at a crossing are exact.
function buildPolys(G, L, comps) {
  const rayOf = (edge, end) => {
    const v = end === "out" ? edge.u : edge.v;
    const he = end === "out" ? edge.fromHe : edge.toHe;
    return L.theta[v] + L.offsets[v][he];
  };
  const pointIndexOf = new Map();
  const polys = comps.map((list, ci) => {
    if (!list.length) return null; // empty components become plain circles
    const points = [];
    list.forEach((e, pos) => {
      const visit = G.visits.find((v) => v.comp === ci && v.pos === pos);
      pointIndexOf.set(`${ci}:${pos}`, points.length);
      points.push([...L.pos[visit.vertex]]);
      const edge = L.edges[visit.outEdge];
      const interior = L.arcPoints(edge, 10).slice(1, -1);
      const d = Math.hypot(
        L.pos[edge.v][0] - L.pos[edge.u][0],
        L.pos[edge.v][1] - L.pos[edge.u][1],
      );
      const delta = Math.min(RAY_SNAP, 0.2 * Math.max(0.12, 0.42 * d));
      const r0 = rayOf(edge, "out");
      const r3 = rayOf(edge, "in");
      interior[0] = [
        L.pos[edge.u][0] + delta * Math.cos(r0),
        L.pos[edge.u][1] + delta * Math.sin(r0),
      ];
      interior[interior.length - 1] = [
        L.pos[edge.v][0] + delta * Math.cos(r3),
        L.pos[edge.v][1] + delta * Math.sin(r3),
      ];
      points.push(...interior);
    });
    return points;
  });
  return { polys, pointIndexOf };
}

// The drawn polyline — not just the Bézier layout — is what must be free of
// stray crossings: snapping moves arc ends by up to RAY_SNAP, which can
// sweep a segment across a neighbouring arc. Verify the final points
// directly; a hit within a small radius of a crossing vertex is the strands
// legitimately meeting at that crossing, anywhere else the drawing would
// show a crossing the code does not have.
function verifyPolys(G, L, polys) {
  const vertexPos = G.vertices.map((v) => L.pos[v.k]);
  const hitPoint = (s1, s2) => {
    const d1 = [s1[1][0] - s1[0][0], s1[1][1] - s1[0][1]];
    const d2 = [s2[1][0] - s2[0][0], s2[1][1] - s2[0][1]];
    const denom = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(denom) < 1e-12) return null;
    const diff = [s2[0][0] - s1[0][0], s2[0][1] - s1[0][1]];
    const t = (diff[0] * d2[1] - diff[1] * d2[0]) / denom;
    const u = (diff[0] * d1[1] - diff[1] * d1[0]) / denom;
    if (t <= 0 || t >= 1 || u <= 0 || u >= 1) return null;
    return [s1[0][0] + d1[0] * t, s1[0][1] + d1[1] * t];
  };
  // Closed loops: every point pairs with its successor, wrap-around included.
  const segsOf = (pts) => pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
  const all = polys.filter(Boolean).map(segsOf);
  for (let a = 0; a < all.length; a++)
    for (let b = a; b < all.length; b++)
      for (let i = 0; i < all[a].length; i++)
        for (let j = b === a ? i + 1 : 0; j < all[b].length; j++) {
          // Adjacent segments meet at their shared point by construction.
          if (a === b && (j === i + 1 || (i === 0 && j === all[a].length - 1)))
            continue;
          const hit = hitPoint(all[a][i], all[b][j]);
          if (!hit) continue;
          if (
            vertexPos.some(
              (v) => Math.hypot(hit[0] - v[0], hit[1] - v[1]) < 0.15,
            )
          )
            continue;
          return false;
        }
  return true;
}

// Routing clearance --------------------------------------------------------
// The lift separates the two strands of a crossing in z, but between
// crossings it cannot: an under-crossing's dip and a nearby over-crossing's
// hump can cancel in the middle of a short arc, leaving both strands near
// z=0 exactly where the planar arcs run close (L6a2's tubes met at arc
// distances of 0.21/0.26 from a crossing with |z| < 0.03). Gate the layout
// search on the planar clearance away from the crossings, so strands stay
// well apart even where the lift is neutral.
// This is a pre-scaling proxy: the viewer scales the whole diagram into its
// viewing volume after the lift, so the rendered clearance depends on the
// diagram's extent (0.16 here gave ~0.24 for L6a2).
const CORRIDOR_CLEARANCE = 0.16;
const CORRIDOR_END_FRACTION = 0.2;
const CORRIDOR_SAMPLES = 24;
// A code with no clear layout still renders, but must not spend seconds
// retrying every seed on every parameter change.
const CLEARANCE_SEARCH_LIMIT = 256;

function corridorClearance(L) {
  const polys = L.edges.map((e) => L.arcPoints(e, CORRIDOR_SAMPLES));
  const keep = (i) =>
    i > CORRIDOR_SAMPLES * CORRIDOR_END_FRACTION &&
    i < CORRIDOR_SAMPLES * (1 - CORRIDOR_END_FRACTION);
  let min = Infinity;
  for (let x = 0; x < polys.length; x++)
    for (let y = x + 1; y < polys.length; y++) {
      const px = polys[x];
      const py = polys[y];
      for (let a = 0; a <= CORRIDOR_SAMPLES; a++) {
        if (!keep(a)) continue;
        for (let b = 0; b <= CORRIDOR_SAMPLES; b++) {
          if (!keep(b)) continue;
          const d = Math.hypot(px[a][0] - py[b][0], px[a][1] - py[b][1]);
          // The gate only needs the threshold: most candidates fail on the
          // first close pair, so stop scanning as soon as one is found.
          if (d < CORRIDOR_CLEARANCE) return d;
          if (d < min) min = d;
        }
      }
    }
  return min;
}

/**
 * Rebuild a planar diagram from a Gauss code. `comps` must be the validated,
 * renumbered components returned by parseGauss (state "ok").
 * @param {Array<Array<{cross:number, sign:number}>>} comps
 * @param {string} name
 */
export function gaussToDiagram(comps, name = "Gauss code", roundness = 1) {
  const problem = validateComps(comps);
  if (problem) throw new Error(problem.message);
  const G = buildGraph(comps);
  const n = G.vertices.length;
  const components = comps.map(() => null);
  const crossings = [];

  if (n > 0) {
    // Try planar rotations in preference order: mirrors route equally well
    // usually, but some codes only lay out cleanly under one of them.
    const rots = planarRotations(G, n <= 4 ? 4 : 2);
    if (!rots.length)
      throw new Error(
        "No planar diagram realizes this code — the over/under pattern is not knot-like",
      );
    let L = null;
    let chosen = null;
    let built = null;
    // Three gates per candidate: the crossings must stay apart, the Bézier
    // layout must be crossing-free, and so must the snapped polyline that
    // actually gets drawn — the snap moves arc ends and can sweep a segment
    // across a neighbour. A fourth gate prefers wide corridors between
    // crossings. The first candidate that clears only the first three is
    // retained as a fallback: a code with no clear layout still renders
    // exactly as it did before this gate existed.
    // Only links pay for the clearance search: on a single component the
    // extra candidates are crossing-invalid, so the gate would spend
    // hundreds of dense crossing checks per rebuild to find no clear
    // layout. Knots keep the original fast search unchanged.
    const clearanceTarget = comps.length > 1 ? CORRIDOR_CLEARANCE : 0;
    let fallback = null;
    let gateFailures = 0;
    const accept = (candidate, rot) => {
      if (!crossingsApart(candidate.pos)) return false;
      // The corridor check is much cheaper than the dense crossing check,
      // and a bad corridor rejects a candidate regardless of its routing.
      // Once a fallback exists, skip the expensive gates on such candidates.
      if (
        clearanceTarget > 0 &&
        corridorClearance(candidate) < clearanceTarget
      ) {
        if (!fallback) {
          // The first crossing-free candidate is kept so a code with no
          // clear layout still renders exactly as it did before the gate.
          if (!verifyLayout(G, candidate)) return false;
          const candidatePolys = buildPolys(G, candidate, comps);
          if (!verifyPolys(G, candidate, candidatePolys.polys)) return false;
          fallback = { candidate, rot, built: candidatePolys };
        }
        if (fallback && ++gateFailures >= CLEARANCE_SEARCH_LIMIT) {
          L = fallback.candidate;
          chosen = fallback.rot;
          built = fallback.built;
          return true;
        }
        return false;
      }
      if (!verifyLayout(G, candidate)) return false;
      const candidatePolys = buildPolys(G, candidate, comps);
      if (!verifyPolys(G, candidate, candidatePolys.polys)) return false;
      L = candidate;
      chosen = rot;
      built = candidatePolys;
      return true;
    };

    // A knot's projection graph is connected; a link's is not, and the
    // Tutte seeding below only makes sense for the connected case.
    const connected = (() => {
      const adj = G.vertices.map(() => []);
      for (const e of G.edges) {
        adj[e.from.vertex].push(e.to.vertex);
        adj[e.to.vertex].push(e.from.vertex);
      }
      const seen = new Set([0]);
      const stack = [0];
      while (stack.length)
        for (const u of adj[stack.pop()])
          if (!seen.has(u)) {
            seen.add(u);
            stack.push(u);
          }
      return seen.size === n;
    })();

    // Twins converge the plain harmonic solve onto collapsed seeds. The
    // force and circle paths cannot rescue a collapsed seed — across both
    // tables, every twin graph that lays out does so on the static path,
    // and every twin graph that fails needs the repulsion seeds — so for
    // connected twin graphs the repulsion search runs right after the
    // static one instead of last.
    const tangled = connected && hasTwins(G);

    // Repulsion-augmented seed search: re-solve each face with the
    // short-range push inside the solve, retry the static route, then a
    // force relax from the same seeds. Deterministic: running it twice
    // would repeat the same work, so callers run it at most once.
    const tryRepulsionSeeds = () => {
      outerR: for (const rot of rots) {
        const faces = [...rot.faces].sort((a, b) => b.length - a.length);
        for (let fi = 0; fi < faces.length; fi++)
          for (const dirn of [1, -1]) {
            const rnd = makeRng(fi * 2 + (dirn > 0 ? 0 : 1) + 1);
            const pos = tutteInit(G, rot, faces[fi], dirn, rnd, 1);
            if (!crossingsApart(pos)) continue;
            for (const angle of SEED_ANGLES)
              if (accept(seedLayout(G, rot.eps, pos, angle, roundness), rot))
                break outerR;
          }
        for (let fi = 0; fi < Math.min(6, faces.length); fi++)
          for (const dirn of [1, -1]) {
            const rnd = makeRng(fi * 2 + (dirn > 0 ? 1 : 2));
            const pos = tutteInit(G, rot, faces[fi], dirn, rnd, 1);
            const seed = fi * 2 + (dirn > 0 ? 1 : 2);
            if (accept(layout(G, rot.eps, seed, null, pos, roundness), rot))
              break outerR;
          }
      }
    };

    if (connected) {
      // Fast path: Tutte-seed each rotation, in preference order, from its
      // faces (largest first) in both orientations, and route the arcs
      // without any force pass — milliseconds for standard tables.
      outer: for (const rot of rots) {
        const faces = [...rot.faces].sort((a, b) => b.length - a.length);
        for (let fi = 0; fi < faces.length; fi++)
          for (const dirn of [1, -1]) {
            const rnd = makeRng(fi * 2 + (dirn > 0 ? 0 : 1) + 1);
            const pos = tutteInit(G, rot, faces[fi], dirn, rnd);
            // The seed geometry decides everything downstream; skip folded
            // seeds before paying for the routing gates.
            if (!crossingsApart(pos)) continue;
            for (const angle of SEED_ANGLES)
              if (accept(seedLayout(G, rot.eps, pos, angle, roundness), rot))
                break outer;
          }
      }
      // Twin graphs: repulsion seeds next — the force and circle paths
      // below cannot clear a collapsed seed.
      if (!L && tangled) tryRepulsionSeeds();
      // Second path: force-relax from the same Tutte seeds. The repulsion
      // untangles seeds the static routing cannot.
      if (!L)
        outer: for (const rot of rots) {
          const faces = [...rot.faces]
            .sort((a, b) => b.length - a.length)
            .slice(0, 6);
          for (let fi = 0; fi < faces.length; fi++)
            for (const dirn of [1, -1]) {
              const rnd = makeRng(fi * 2 + (dirn > 0 ? 1 : 2));
              const pos = tutteInit(G, rot, faces[fi], dirn, rnd);
              const seed = fi * 2 + (dirn > 0 ? 1 : 2);
              if (accept(layout(G, rot.eps, seed, null, pos, roundness), rot))
                break outer;
            }
        }
    }

    // Last path: circle placement with a warm-started seed loop. Small
    // graphs converge quickly; give the search enough tries to find a
    // crossing-free routing (the pass rate per seed is only a few percent
    // for tangled codes). Failed layouts warm-start the next try.
    if (!L) {
      const maxSeeds = n <= 4 ? 48 : n <= 6 ? 24 : n <= 10 ? 16 : 8;
      for (const rot of rots) {
        let warm = null;
        for (let seed = 1; seed <= maxSeeds && !L; seed++) {
          const candidate = layout(G, rot.eps, seed, warm, null, roundness);
          if (!accept(candidate, rot))
            warm = { pos: candidate.pos.map((p) => [...p]) };
        }
      }
    }
    // Repulsion seeds as the very last resort — for graphs without twins
    // (degree-2-vertex cases and anything else the Tutte family misses).
    // Twin graphs already ran this search above; it is deterministic, so
    // repeating it would only repeat the failure.
    if (!L && !tangled) tryRepulsionSeeds();
    // No candidate cleared the corridors — use the first crossing-free one.
    if (!L && fallback) {
      L = fallback.candidate;
      chosen = fallback.rot;
      built = fallback.built;
    }
    if (!L) throw new Error("Could not lay out this Gauss code in the plane");
    const rot = chosen;
    const { polys, pointIndexOf: visitPointIndex } = built;
    polys.forEach((points, ci) => {
      if (points) components[ci] = { points };
    });

    // Arc lengths per component, then crossing endpoints on them.
    const arcsByComp = components.map((c) => {
      const arcs = [0];
      for (let k = 1; k < c.points.length; k++)
        arcs.push(
          arcs[k - 1] +
            Math.hypot(
              c.points[k][0] - c.points[k - 1][0],
              c.points[k][1] - c.points[k - 1][1],
            ),
        );
      return arcs;
    });
    const endpoint = (visit) => {
      const idx = visitPointIndex.get(`${visit.comp}:${visit.pos}`);
      return {
        comp: visit.comp,
        arc: arcsByComp[visit.comp][idx],
        pointIndex: idx,
      };
    };
    G.vertices.forEach((v) => {
      crossings.push({
        x: L.pos[v.k][0],
        y: L.pos[v.k][1],
        sign: rot.eps[v.k],
        over: endpoint(v.O),
        under: endpoint(v.U),
      });
    });
  }

  // Empty components (no crossings) become plain circles: a row centered on
  // the knot, or beside it when the code also has crossed components.
  const empties = comps
    .map((list, ci) => (list.length ? -1 : ci))
    .filter((ci) => ci >= 0);
  if (empties.length) {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let hasKnot = false;
    for (const c of components)
      if (c) {
        hasKnot = true;
        for (const [x, y] of c.points) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
    const r = hasKnot ? 0.55 : 0.8;
    const stepX = 2 * r + 0.5;
    empties.forEach((ci, i) => {
      const cx = hasKnot
        ? maxX + 1.2 + r + i * stepX
        : (i - (empties.length - 1) / 2) * stepX;
      const cy = hasKnot ? (minY + maxY) / 2 : 0;
      components[ci] = { points: circlePoints(cx, cy, r) };
    });
  }

  return {
    name,
    source: "gauss",
    braid: "",
    strands: comps.length,
    crossingsCount: n,
    components,
    crossings,
  };
}
