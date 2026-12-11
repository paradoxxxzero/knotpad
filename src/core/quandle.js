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
export const quandle = (id) => byId.get(id);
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
// stopOnNonConstant halts at the first leaf whose colors are not all equal.
// Returns the first non-constant coloring found (or null), the number of
// colorings collected, and whether the search space was exhausted.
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
      if (stopOnNonConstant) {
        if (colors.every((v) => v === colors[0])) return;
        stop = true;
      }
      found.push(colors.slice());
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
  return {
    coloring: found.length ? found[found.length - 1] : null,
    count: found.length,
    exhausted,
  };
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
  return QUANDLES.map((q) => {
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
  });
}

// One coloring per (diagram, quandle), cached by diagram object identity —
// diagrams are replaced wholesale on every edit, never mutated.
const coloringCache = new WeakMap();

/**
 * A single Q-coloring of a diagram for visualizing: the first non-constant
 * one if it exists.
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
  if (res.coloring)
    return { colors: res.coloring, constantOnly: false, note: null };
  if (res.exhausted) return { colors: null, constantOnly: true, note: null };
  return {
    colors: null,
    constantOnly: false,
    note: "too many colorings to enumerate",
  };
};

// The quandle the app colors with while the picker is on "auto": the first
// built-in, in list order, that admits a non-constant coloring of the
// diagram — the smallest structure that distinguishes the knot. The trefoil
// lands on R₃, the figure-eight on R₅ (its R₃ and R₄ colorings are all
// constant). Knots nothing in the built-in set colors — the unknot, and
// determinant-1 knots like T(5,3), whose Fox, S₃, D₄ and Q₈ colorings are
// all constant — fall back to R₃, which then renders in the picked color.
// Lookup results are cached per diagram, so resolving repeatedly is cheap.
export function autoQuandleId(diagram) {
  for (const q of QUANDLES)
    if (findQuandleColoring(diagram, q).colors) return q.id;
  return "R3";
}
