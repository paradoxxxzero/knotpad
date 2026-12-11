// Finite quandles and knot colorings by them.
//
// A quandle is a set with an operation * such that x * x = x,
// (x * y) * z = (x * z) * (y * z), and right multiplication by any element is
// a bijection. A Q-coloring of a diagram assigns quandle elements to its arcs
// so that every crossing satisfies z = x * y between the over arc y and the
// incoming/outgoing under arcs x, z (core/arcs.js). The number of colorings
// is a knot invariant; the constant colorings (all arcs equal, one per quandle
// element) always exist, so the non-constant count is total minus order.
//
// Dihedral quandles R_n — x * y = 2y - x mod n, the Fox n-colorings — make the
// crossing relations linear over Z_n, so their coloring count is exact
// integer arithmetic: diagonalize the relation matrix over Z with unimodular
// row/column operations (which preserve the solution count mod n) and combine
// the per-variable counts. General quandles fall back to constraint
// propagation plus DFS under a node budget, and report null when the budget
// runs out rather than guessing.

import { diagramArcs } from "./arcs.js";

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub = (v) =>
  String(v)
    .split("")
    .map((c) => (c >= "0" && c <= "9" ? SUB[Number(c)] : c))
    .join("");

// Search budget for the general-quandle DFS, in branch nodes.
const DFS_BUDGET = 50000;

// Leaves collected when looking for a coloring to render: a bounded sample
// of the coloring space, from which the densest leaf is kept. The first
// leaf a search happens to reach can wear only two or three hues on a knot
// whose space allows many more; the sample makes the render informative
// without enumerating an astronomical number of leaves.
const LEAF_CAP = 64;

const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};

// Dihedral quandle R_n: x * y = 2y - x mod n. The crossing relation
// z = 2y - x is linear, with coefficients (in, over, out) = (1, -2, 1).
const dihedral = (n) => ({
  id: `R${n}`,
  name: `R${sub(n)}`,
  order: n,
  op: Array.from({ length: n }, (_, x) =>
    Array.from({ length: n }, (_, y) => (((2 * y - x) % n) + n) % n),
  ),
  linear: true,
  lin: [1, -2, 1],
});

// Conjugation quandle of a finite group given by its multiplication table
// (element 0 must be the identity): x * y = y x y⁻¹.
const conjugation = (id, name, mul) => {
  const order = mul.length;
  const inv = mul.map((row) => row.indexOf(0));
  const op = [];
  for (let x = 0; x < order; x++)
    op.push(Array.from({ length: order }, (_, y) => mul[mul[y][x]][inv[y]]));
  return { id, name, order, op, linear: false };
};

// S₃: r³ = s² = 1, srs = r⁻¹. Element i*2+j is rⁱsʲ.
const s3mul = (() => {
  const mul = [];
  for (let a = 0; a < 3; a++)
    for (let b = 0; b < 2; b++) {
      const row = [];
      for (let c = 0; c < 3; c++)
        for (let d = 0; d < 2; d++)
          // (r^a s^b)(r^c s^d) = r^(a + (-1)^b c) s^(b+d)
          row.push(
            ((((a + (b === 0 ? c : -c)) % 3) + 3) % 3) * 2 + ((b + d) % 2),
          );
      mul.push(row);
    }
  return mul;
})();

// D₄: r⁴ = s² = 1, srs = r⁻¹. Element i*2+j is rⁱsʲ.
const d4mul = (() => {
  const mul = [];
  for (let a = 0; a < 4; a++)
    for (let b = 0; b < 2; b++) {
      const row = [];
      for (let c = 0; c < 4; c++)
        for (let d = 0; d < 2; d++)
          row.push(
            ((((a + (b === 0 ? c : -c)) % 4) + 4) % 4) * 2 + ((b + d) % 2),
          );
      mul.push(row);
    }
  return mul;
})();

// Q₈ = {±1, ±i, ±j, ±k}, i² = j² = k² = -1, ij = k, jk = i, ki = j,
// ji = -k, ... Element order: 1, -1, i, -i, j, -j, k, -k.
const q8mul = (() => {
  const idx = { 1: 0, "-1": 1, i: 2, "-i": 3, j: 4, "-j": 5, k: 6, "-k": 7 };
  const names = [
    ["1", "-1", "i", "-i", "j", "-j", "k", "-k"],
    ["-1", "1", "-i", "i", "-j", "j", "-k", "k"],
    ["i", "-i", "-1", "1", "k", "-k", "-j", "j"],
    ["-i", "i", "1", "-1", "-k", "k", "j", "-j"],
    ["j", "-j", "-k", "k", "-1", "1", "i", "-i"],
    ["-j", "j", "k", "-k", "1", "-1", "-i", "i"],
    ["k", "-k", "j", "-j", "-i", "i", "-1", "1"],
    ["-k", "k", "-j", "j", "i", "-i", "1", "-1"],
  ];
  return names.map((row) => row.map((name) => idx[name]));
})();

// The group tables behind the conjugation quandles, exported so the harness
// can verify the group axioms they were built from.
export const groupTables = { S3: s3mul, D4: d4mul, Q8: q8mul };

// Trivial quandle: x * y = x (right multiplication is the identity, hence a
// bijection). Every crossing forces its two under arcs equal, so a knot
// diagram has exactly n colorings — a contrast case, never interesting.
const trivial = () => ({
  id: "Trivial",
  name: "Trivial",
  order: 3,
  op: Array.from({ length: 3 }, (_, x) => [x, x, x]),
  linear: true,
  lin: [-1, 0, 1],
});

export const QUANDLES = [
  ...[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(dihedral),
  conjugation("S3", "Conjugation S₃", s3mul),
  conjugation("D4", "Conjugation D₄", d4mul),
  conjugation("Q8", "Conjugation Q₈", q8mul),
  trivial(),
];

const byId = new Map(QUANDLES.map((q) => [q.id, q]));

// Dihedral quandles beyond the built-in table, built on demand and cached:
// the auto pick discovers its modulus from the diagram's determinant, so
// R₁₃ and friends must resolve as first-class quandles even though the
// picker only lists the table. The cap guards table construction against
// pathological determinants; no knot in the table needs n past 109.
const DYNAMIC_MAX = 1024;
const dynamicDihedrals = new Map();
const dynamicDihedral = (n) => {
  let q = dynamicDihedrals.get(n);
  if (!q && n >= 2 && n <= DYNAMIC_MAX) {
    q = dihedral(n);
    dynamicDihedrals.set(n, q);
  }
  return q;
};

export const quandle = (id) => {
  const hit = byId.get(id);
  if (hit) return hit;
  const m = /^R(\d+)$/.exec(id);
  return m ? dynamicDihedral(Number(m[1])) : undefined;
};
// The picker's options: "auto" first — the app colors with the quandle
// autoQuandleId picks for the current knot — then every built-in as a manual
// override.
export const quandleOptions = () => [
  { value: "auto", label: "Auto" },
  ...QUANDLES.map((q) => ({ value: q.id, label: q.name })),
];

// The relation matrix of a diagram for a linear quandle: one row per crossing
// with the lin coefficients on the in, over and out arc columns, so the
// colorings are exactly the solutions of Mx ≡ 0 (mod n).
const relationMatrix = (roles, q) =>
  roles.crossings.map((c) => {
    const row = new Array(roles.arcs.length).fill(0);
    row[c.in] += q.lin[0];
    row[c.over] += q.lin[1];
    row[c.out] += q.lin[2];
    return row;
  });

// The dihedral crossing relation's coefficients, for the determinant below,
// which is built from the diagram alone.
const FOX_LIN = [1, -2, 1];

/**
 * Fox determinant of a diagram: the absolute value of the determinant of
 * its coloring matrix with one row and one column removed. Exact
 * fraction-free integer arithmetic (Bareiss elimination). Null when the
 * diagram has no crossings or is degenerate (arcs and crossings of
 * different counts).
 *
 * For a knot every such minor has the same absolute value — the classical
 * determinant |Δ_K(−1)| — and it decides which dihedral quandles color the
 * knot: a non-constant R_n coloring exists exactly when gcd(n, det) > 1.
 * For a link the minors can differ, so the value is only a representative;
 * the discovery below is restricted to knots, where the criterion is a
 * theorem.
 */
export function foxDeterminant(roles) {
  if (!roles || !roles.crossings.length) return null;
  const rows = roles.crossings.length;
  if (rows !== roles.arcs.length) return null;
  const M = roles.crossings.map((c) => {
    const row = new Array(rows).fill(0);
    row[c.in] += FOX_LIN[0];
    row[c.over] += FOX_LIN[1];
    row[c.out] += FOX_LIN[2];
    return row;
  });
  const n = rows - 1; // the minor: drop the last row and column
  if (n === 0) return 1;
  const A = M.slice(0, n).map((r) => r.slice(0, n));
  let sign = 1;
  let prev = 1;
  for (let i = 0; i < n; i++) {
    let piv = -1;
    for (let j = i; j < n; j++)
      if (A[j][i] !== 0) {
        piv = j;
        break;
      }
    if (piv < 0) return 0;
    if (piv !== i) {
      [A[i], A[piv]] = [A[piv], A[i]];
      sign = -sign;
    }
    for (let j = i + 1; j < n; j++)
      for (let k = i + 1; k < n; k++)
        A[j][k] = (A[j][k] * A[i][i] - A[j][i] * A[i][k]) / prev;
    prev = A[i][i];
  }
  return Math.abs(sign * A[n - 1][n - 1]);
}

// The smallest dihedral quandle that can color a knot non-constantly,
// discovered from its determinant: for a knot, non-constant R_n colorings
// exist exactly when gcd(n, det) > 1, so scanning n upward from 3 lands on
// the smallest modulus that works — including the ones past the built-in
// table (6₃ has determinant 13, so R₁₃ is the first modulus that colors
// it). Null unless the diagram is a knot with determinant > 1: links keep
// the built-in behavior (the criterion above is a knot theorem), and
// determinant-1 knots — the unknot, T(5,3) — are constant-only in every
// R_n, so nothing can be discovered for them.
function discoveredDihedral(roles) {
  if (!roles || new Set(roles.arcs.map((x) => x.comp)).size !== 1) return null;
  const det = foxDeterminant(roles);
  if (det === null || det <= 1) return null;
  let n = 3;
  while (n <= DYNAMIC_MAX && gcd(n, det) === 1) n++;
  return n <= DYNAMIC_MAX ? { n, det } : null;
}

/**
 * Number of solutions of Mx ≡ 0 (mod n), x ranging over the integers mod n.
 *
 * Diagonalizes M over the integers with unimodular row and column operations
 * only — these preserve the solution count because they are bijections mod n —
 * then multiplies the per-equation counts: gcd(d, n) choices for each pivot
 * variable, n for each free one. Exact, and cheap even for diagrams with
 * dozens of crossings; the result can be astronomically large, hence BigInt.
 */
export function linearColoringCount(matrix, n) {
  const rows = matrix.length;
  const cols = rows ? matrix[0].length : 0;
  const A = matrix.map((r) => r.slice());
  let rank = 0;
  let guard = 0;
  const limit = 1 + 64 * rows * cols * (rows + cols);
  for (let r = 0; r < Math.min(rows, cols); r++) {
    // Smallest nonzero entry of the remaining submatrix becomes the pivot.
    let bi = -1;
    let bj = -1;
    let best = 0;
    for (let i = r; i < rows; i++)
      for (let j = r; j < cols; j++) {
        const v = Math.abs(A[i][j]);
        if (v !== 0 && (best === 0 || v < best)) {
          best = v;
          bi = i;
          bj = j;
        }
      }
    if (bi < 0) break; // the submatrix is zero; the rest is free variables
    if (bi !== r) {
      const t = A[bi];
      A[bi] = A[r];
      A[r] = t;
    }
    if (bj !== r)
      for (let i = 0; i < rows; i++) {
        const t = A[i][bj];
        A[i][bj] = A[i][r];
        A[i][r] = t;
      }
    // Euclidean sweeps clear row r and column r around the pivot; a row swap
    // during the column sweep can reopen row r, so repeat until stable.
    let progress = true;
    while (progress) {
      progress = false;
      for (let j = r + 1; j < cols; j++) {
        while (A[r][j] !== 0) {
          if (++guard > limit)
            throw new Error("diagonalization did not converge");
          if (Math.abs(A[r][j]) < Math.abs(A[r][r])) {
            for (let i = 0; i < rows; i++) {
              const t = A[i][r];
              A[i][r] = A[i][j];
              A[i][j] = t;
            }
            progress = true;
          } else {
            const qm = Math.trunc(A[r][j] / A[r][r]);
            for (let i = r; i < rows; i++) A[i][j] -= qm * A[i][r];
          }
        }
      }
      for (let i = r + 1; i < rows; i++) {
        while (A[i][r] !== 0) {
          if (++guard > limit)
            throw new Error("diagonalization did not converge");
          if (Math.abs(A[i][r]) < Math.abs(A[r][r])) {
            const t = A[i];
            A[i] = A[r];
            A[r] = t;
            progress = true;
          } else {
            const qm = Math.trunc(A[i][r] / A[r][r]);
            for (let j = 0; j < cols; j++) A[i][j] -= qm * A[r][j];
          }
        }
      }
      for (let j = r + 1; j < cols; j++)
        if (A[r][j] !== 0) {
          progress = true;
          break;
        }
      if (!progress)
        for (let i = r + 1; i < rows; i++)
          if (A[i][r] !== 0) {
            progress = true;
            break;
          }
    }
    rank++;
  }
  let count = 1n;
  for (let r = 0; r < rank; r++) count *= BigInt(gcd(A[r][r], n));
  return count * BigInt(n) ** BigInt(cols - rank);
}

// DFS over arc colorings with constraint propagation. At a crossing, any two
// of the three arc colors determine the third when the needed translation is
// a bijection (see invRight/invRow below); otherwise the missing arc is left
// to branching. Branches pick the most-referenced unknown arc, which
// propagates furthest per guess.
//
// stopOnNonConstant collects non-constant leaves up to LEAF_CAP and leaves
// the choice of which one to keep to the caller (the densest is the
// informative one); the search halts early once the sample is full.
// Returns the leaves collected, and whether the search space was exhausted.
const searchColorings = (roles, q, budget, stopOnNonConstant) => {
  const { arcs, crossings } = roles;
  const a = arcs.length;
  const colors = new Array(a).fill(-1);
  const refs = new Array(a).fill(0);
  for (const c of crossings)
    for (const role of ["in", "out", "over"]) refs[c[role]]++;
  // invRight[z][w] = the x with x * z = w: right multiplication by z is a
  // bijection, so the incoming under arc is always derivable from the other
  // two. Solving the over arc (in * over = out) would need the row of *in*
  // to be a permutation, which the quandle axioms do not guarantee — in
  // Con(S₃) every row's image is a conjugacy class — so over is derived only
  // when the row is one, and left to branching otherwise.
  const invRight = Array.from({ length: q.order }, (_, z) => {
    const p = new Array(q.order);
    for (let x = 0; x < q.order; x++) p[q.op[x][z]] = x;
    return p;
  });
  const invRow = q.op.map((row) => {
    if (new Set(row).size !== q.order) return null;
    const p = new Array(q.order);
    for (let y = 0; y < q.order; y++) p[row[y]] = y;
    return p;
  });
  const found = [];
  let nodes = 0;
  let exhausted = true;
  let stop = false;

  const propagate = () => {
    let changed = true;
    while (changed) {
      changed = false;
      for (const c of crossings) {
        const xi = colors[c.in];
        const yo = colors[c.over];
        const zo = colors[c.out];
        const nKnown =
          (xi >= 0 ? 1 : 0) + (yo >= 0 ? 1 : 0) + (zo >= 0 ? 1 : 0);
        if (nKnown === 3) {
          if (q.op[xi][yo] !== zo) return false;
        } else if (nKnown === 2) {
          if (xi < 0) {
            colors[c.in] = invRight[yo][zo]; // in * over = out
            changed = true;
          } else if (yo < 0) {
            if (invRow[xi]) {
              colors[c.over] = invRow[xi][zo];
              changed = true;
            }
          } else {
            colors[c.out] = q.op[xi][yo]; // out = in * over
            changed = true;
          }
        }
      }
    }
    return true;
  };

  const search = () => {
    if (stop) return;
    if (++nodes > budget) {
      exhausted = false;
      return;
    }
    let unknown = -1;
    for (let j = 0; j < a; j++)
      if (colors[j] < 0) {
        unknown = j;
        break;
      }
    if (unknown < 0) {
      if (stopOnNonConstant && colors.every((v) => v === colors[0])) return;
      found.push(colors.slice());
      if (stopOnNonConstant && found.length >= LEAF_CAP) stop = true;
      return;
    }
    let best = unknown;
    for (let j = 0; j < a; j++)
      if (colors[j] < 0 && refs[j] > refs[best]) best = j;
    const snap = colors.slice();
    for (let v = 0; v < q.order; v++) {
      // Reset to the pre-branch state: propagation during the previous value
      // may have colored other arcs, and those guesses must not leak.
      for (let j = 0; j < a; j++) colors[j] = snap[j];
      colors[best] = v;
      if (propagate()) search();
      if (stop) return;
    }
    return;
  };

  search();
  return { leaves: found, count: found.length, exhausted };
};

// The leaf wearing the most distinct quandle elements: the most informative
// of a sample to render. Ties keep the first, so the choice is deterministic.
const densestColoring = (leaves) => {
  let best = null;
  let bestSpread = -1;
  for (const colors of leaves) {
    const spread = new Set(colors).size;
    if (spread > bestSpread) {
      bestSpread = spread;
      best = colors;
    }
  }
  return best;
};

/**
 * Coloring counts for every built-in quandle.
 * @returns {null | {quandle, total: bigint|null, nonConstant: bigint|null,
 *   note: string|null}[]} null for a degenerate diagram; total is null when
 *   the enumeration budget ran out.
 */
export function quandleColoringStats(diagram) {
  const roles = diagramArcs(diagram);
  if (!roles) return null;
  const a = roles.arcs.length;
  const rowFor = (q) => {
    let total = null;
    let note = null;
    if (!roles.crossings.length) {
      // No crossings: every arc is free.
      total = BigInt(q.order) ** BigInt(a);
    } else if (q.linear) {
      total = linearColoringCount(relationMatrix(roles, q), q.order);
    } else {
      const res = searchColorings(roles, q, DFS_BUDGET, false);
      if (res.exhausted) total = BigInt(res.count);
      else note = "too many colorings to enumerate";
    }
    return {
      quandle: q,
      total,
      nonConstant: total === null ? null : total - BigInt(q.order),
      note,
    };
  };
  const rows = QUANDLES.map(rowFor);
  // The panel must tell the same story as the render: list the quandle the
  // auto pick wears when the built-in table does not include it.
  const auto = quandle(autoQuandleId(diagram));
  if (auto && !rows.some((r) => r.quandle.id === auto.id))
    rows.push(rowFor(auto));
  return rows;
}

// One coloring per (diagram, quandle), cached by diagram object identity —
// diagrams are replaced wholesale on every edit, never mutated.
const coloringCache = new WeakMap();

/**
 * A single Q-coloring of a diagram for visualizing: the densest of a
 * bounded sample of the non-constant ones, if any exist.
 * @returns {{colors: number[]|null, constantOnly: boolean, note: string|null}}
 *   colors maps arc id (core/arcs.js order) to a quandle element; null when
 *   no coloring could be found (only constant colorings exist, the diagram is
 *   degenerate, or the enumeration budget ran out).
 */
export function findQuandleColoring(diagram, q) {
  let perDiagram = coloringCache.get(diagram);
  if (!perDiagram) {
    perDiagram = new Map();
    coloringCache.set(diagram, perDiagram);
  }
  const hit = perDiagram.get(q.id);
  if (hit) return hit;
  let result;
  try {
    result = searchQuandleColoring(diagram, q);
  } catch {
    // The diagonalization guard or a layout surprise: degrade to uncolored
    // rather than crash a render.
    result = {
      colors: null,
      constantOnly: false,
      note: "coloring search failed",
    };
  }
  perDiagram.set(q.id, result);
  return result;
}

const searchQuandleColoring = (diagram, q) => {
  const roles = diagramArcs(diagram);
  if (!roles)
    return { colors: null, constantOnly: false, note: "degenerate diagram" };
  if (!roles.crossings.length) {
    // No crossings: every arc is free. A single arc admits only the constant
    // colorings; several admit non-constant ones (arc 0 differs from rest).
    if (roles.arcs.length < 2)
      return { colors: null, constantOnly: true, note: null };
    const colors = new Array(roles.arcs.length).fill(0);
    colors[0] = 1;
    return { colors, constantOnly: false, note: null };
  }
  // Linear quandles know their exact count: total === order means every
  // coloring is constant, which the DFS would have to prove by exhaustion.
  if (
    q.linear &&
    linearColoringCount(relationMatrix(roles, q), q.order) === BigInt(q.order)
  )
    return { colors: null, constantOnly: true, note: null };
  const res = searchColorings(roles, q, DFS_BUDGET, true);
  const coloring = densestColoring(res.leaves);
  if (coloring) return { colors: coloring, constantOnly: false, note: null };
  if (res.exhausted) return { colors: null, constantOnly: true, note: null };
  return {
    colors: null,
    constantOnly: false,
    note: "too many colorings to enumerate",
  };
};

// The quandle the app colors with while the picker is on "auto". The finest
// dihedral modulus the diagram can support goes first: the hues a coloring
// wears are bounded by its modulus, so 8₁₁ (determinant 27) wears R₂₇ — up
// to eight hues on its eight arcs — rather than the three R₃ gave it. For a
// knot the determinant itself always colors non-constantly (the gcd
// criterion at n = det), and the search verifies anyway; for a link the
// minor is only a representative of the relation matrix, so its verification
// can fail and the fall-through continues. Knots the dynamic cap rules out
// fall back to the smallest modulus the determinant admits, then to the
// built-in table in list order; determinant-1 knots — the unknot, T(5,3),
// whose Fox, S₃, D, and Q₈ colorings are all constant — and anything else
// uncolorable fall back to R₃, which renders in the picked color.
// A link's minor is a representative of the relation matrix, not a theorem,
// and its dihedral spaces can be rigid — L6n1's Fox colorings wear exactly
// two values at every modulus — so the link's auto pick renders the most
// informative quandle it tries: the candidate whose densest sampled
// coloring wears the most hues, ties going to candidate order (the minor
// first, then the built-in table).
const linkAutoId = (diagram, det) => {
  const candidates = [];
  // R₂'s operation collapses (x * y = x mod 2), so its "colorings" say
  // nothing about the link; the minor only qualifies as a candidate from 3.
  if (det !== null && det >= 3 && det <= DYNAMIC_MAX)
    candidates.push(dynamicDihedral(det));
  candidates.push(...QUANDLES);
  let best = null;
  let bestSpread = -1;
  for (const q of candidates) {
    const found = findQuandleColoring(diagram, q);
    if (!found.colors) continue;
    const spread = new Set(found.colors).size;
    if (spread > bestSpread) {
      bestSpread = spread;
      best = q;
    }
  }
  return best ? best.id : "R3";
};

// Lookup results are cached per diagram, so resolving repeatedly is cheap.
export function autoQuandleId(diagram) {
  const roles = diagramArcs(diagram);
  const det = foxDeterminant(roles);
  const oneComponent =
    !!roles && new Set(roles.arcs.map((x) => x.comp)).size === 1;
  if (!oneComponent) return linkAutoId(diagram, det);
  if (det !== null && det > 1 && det <= DYNAMIC_MAX) {
    const q = dynamicDihedral(det);
    if (findQuandleColoring(diagram, q).colors) return q.id;
  }
  const found = discoveredDihedral(roles);
  if (found) {
    const q = dynamicDihedral(found.n);
    if (findQuandleColoring(diagram, q).colors) return q.id;
  }
  for (const q of QUANDLES)
    if (findQuandleColoring(diagram, q).colors) return q.id;
  return "R3";
}
