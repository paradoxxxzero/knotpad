// Verify the quandle machinery in src/core/{arcs,quandle}.js and its
// integration in knotColor.js.
//
// Checks, in order:
//  1. the group axioms behind the conjugation quandles,
//  2. the quandle axioms of every built-in quandle,
//  3. the arc decomposition's bookkeeping on real library diagrams,
//  4. closed-form coloring counts (unknot, trefoil, Hidden unknot),
//  5. agreement of the three counting paths — exact linear algebra, the
//     propagation DFS, and a naive brute-force enumeration — on every
//     library diagram small enough to brute force,
//  6. diagram invariance across the library's own same-knot pairs,
//     including mirror pairs and gauss-vs-braid pipelines,
//  7. findQuandleColoring: validity, constant-only detection, timing,
//  8. linearColoringCount against brute force on random integer matrices,
//  9. colorCurves in quandle mode: shape, alignment, RGB range,
//  10. auto quandle selection: per-knot resolution, fallback and the
//     "auto" quandleId mode of colorCurves,
//  11. the Fox determinant and the dihedral discovery past the built-in
//     table: known determinants, the reported constant-only knots, axiom
//     validity of discovered quandles, and a library sweep whose auto pick
//     must color every knot whose determinant is not 1.
//
// Usage: node scratch/verify-quandles.mjs

import {
  parseGauss,
  gaussToDiagram,
  TABLE_MAX_CROSSINGS,
} from "../src/core/gauss.js";
import { parseBraid } from "../src/core/notation.js";
import { braidToDiagram } from "../src/core/braid.js";
import { braidToGauss, gaussToBraid } from "../src/core/gaussToBraid.js";
import { parsePD } from "../src/core/pd.js";
import { parseDT } from "../src/core/dt.js";
import { parseConway } from "../src/core/conway.js";
import { katlasKnots } from "../src/core/katlas.js";
import { convertNotation, NOTATIONS } from "../src/core/convert.js";
import { presets } from "../src/core/library.js";
import { diagramArcs } from "../src/core/arcs.js";
import {
  QUANDLES,
  groupTables,
  quandle,
  quandleColoringStats,
  quandleOptions,
  findQuandleColoring,
  linearColoringCount,
  autoQuandleId,
  foxDeterminant,
} from "../src/core/quandle.js";
import {
  colorCurves,
  quandlePaletteColor,
  COLOR_BY_OPTIONS,
} from "../src/core/knotColor.js";

let failures = 0;
const check = (name, cond, detail = "") => {
  if (cond) console.log(`ok   ${name}`);
  else {
    failures++;
    console.log(`FAIL ${name}${detail ? ` — ${detail}` : ""}`);
  }
};

// ---------------------------------------------------------------- diagrams

const findPreset = (key) =>
  presets.find((p) => p.name === key || p.id === key) ??
  (() => {
    throw new Error(`no preset matching ${key}`);
  })();

const diagramOf = (p, forceBraid = false) => {
  if (!forceBraid && p.gauss)
    return gaussToDiagram(
      parseGauss(p.gauss, { maxCrossings: TABLE_MAX_CROSSINGS }).tokens,
      p.name,
    );
  return braidToDiagram(parseBraid(p.braid).tokens, p.name);
};

const circlePoints = (n = 64) =>
  Array.from({ length: n }, (_, i) => [
    Math.cos((2 * Math.PI * i) / n),
    Math.sin((2 * Math.PI * i) / n),
  ]);
const unknotDiagram = {
  components: [{ points: circlePoints() }],
  crossings: [],
};

// ------------------------------------------------------------- 1. groups

for (const [name, mul] of Object.entries(groupTables)) {
  const n = mul.length;
  let ident = true;
  for (let x = 0; x < n; x++)
    if (mul[0][x] !== x || mul[x][0] !== x) ident = false;
  let assoc = true;
  for (let a = 0; a < n; a++)
    for (let b = 0; b < n; b++)
      for (let c = 0; c < n; c++)
        if (mul[mul[a][b]][c] !== mul[a][mul[b][c]]) assoc = false;
  let inv = true;
  for (let x = 0; x < n; x++)
    if (!mul[x].includes(0) || !mul.some((row) => row[x] === 0)) inv = false;
  check(
    `group ${name}: identity, associativity, inverses`,
    ident && assoc && inv,
  );
}

// ----------------------------------------------------------- 2. quandles

for (const q of QUANDLES) {
  let idem = true;
  let dist = true;
  let bi = true;
  for (let x = 0; x < q.order; x++) if (q.op[x][x] !== x) idem = false;
  for (let x = 0; x < q.order; x++)
    for (let y = 0; y < q.order; y++)
      for (let z = 0; z < q.order; z++)
        if (q.op[q.op[x][y]][z] !== q.op[q.op[x][z]][q.op[y][z]]) dist = false;
  for (let y = 0; y < q.order; y++) {
    const seen = new Set();
    for (let x = 0; x < q.order; x++) seen.add(q.op[x][y]);
    if (seen.size !== q.order) bi = false;
  }
  check(`quandle ${q.id}: axioms`, idem && dist && bi);
}

// ---------------------------------------------------- 3. arc bookkeeping

const arcsValid = (diagram, roles) => {
  const a = roles.arcs.length;
  if (a === 0) return false;
  for (const c of roles.crossings)
    for (const role of ["in", "out", "over"])
      if (!(c[role] >= 0 && c[role] < a)) return false;
  const comps = new Set(roles.arcs.map((x) => x.comp));
  for (const comp of comps) {
    const starts = roles.arcs.filter((x) => x.comp === comp && x.start >= 0);
    if (
      starts.length &&
      new Set(starts.map((x) => x.start)).size !== starts.length
    )
      return false;
  }
  return true;
};

// --------------------------------------------------- 4. closed forms

const statsFor = (diagram) => {
  const s = quandleColoringStats(diagram);
  return new Map(s.map((x) => [x.quandle.id, x]));
};
const total = (s, id) => s.get(id)?.total?.toString() ?? "missing";

{
  const s = statsFor(unknotDiagram);
  check(
    "unknot: every quandle has exactly order colorings, none non-constant",
    QUANDLES.every((q) => s.get(q.id).total === BigInt(q.order)) &&
      QUANDLES.every((q) => s.get(q.id).nonConstant === 0n),
    QUANDLES.map((q) => `${q.id}:${total(s, q.id)}`).join(" "),
  );
}
{
  const trefoil = diagramOf(findPreset("Trefoil"));
  const s = statsFor(trefoil);
  check(
    "trefoil diagram: 3 crossings, 1 component",
    trefoil.crossings.length === 3 && trefoil.components.length === 1,
  );
  check(
    "trefoil R₃ = 9 colorings, 6 non-constant",
    total(s, "R3") === "9" && s.get("R3").nonConstant === 6n,
    `got ${total(s, "R3")}`,
  );
  check(
    "trefoil R₅ = 5 colorings, constant only",
    total(s, "R5") === "5" && s.get("R5").nonConstant === 0n,
    `got ${total(s, "R5")}`,
  );
  const fc = findQuandleColoring(
    trefoil,
    QUANDLES.find((q) => q.id === "R3"),
  );
  const roles = diagramArcs(trefoil);
  const valid =
    fc.colors !== null &&
    fc.colors.some((v) => v !== fc.colors[0]) &&
    roles.crossings.every(
      (c) =>
        QUANDLES.find((q) => q.id === "R3").op[fc.colors[c.in]][
          fc.colors[c.over]
        ] === fc.colors[c.out],
    );
  check(
    "trefoil R₃ coloring found, non-constant, satisfies every crossing",
    valid,
  );
  const fc5 = findQuandleColoring(
    trefoil,
    QUANDLES.find((q) => q.id === "R5"),
  );
  check(
    "trefoil R₅: constant-only detected",
    fc5.colors === null && fc5.constantOnly,
  );
}
{
  // The preset was removed from the library; its braid still realizes the
  // six-crossing unknot that this invariance check exercises.
  const hidden = braidToDiagram(
    parseBraid("1 1 2 -1 -2 2").tokens,
    "Hidden unknot",
  );
  const s = statsFor(hidden);
  check(
    "Hidden unknot (6 crossings): invariance — every count equals the unknot's",
    hidden.crossings.length === 6 &&
      QUANDLES.every((q) => s.get(q.id).total === BigInt(q.order)),
    QUANDLES.map((q) => `${q.id}:${total(s, q.id)}`).join(" "),
  );
}

// ------------------------------------------- 5. counting-path agreement

const bruteForceCount = (roles, q) => {
  const a = roles.arcs.length;
  const colors = new Array(a).fill(0);
  const span = q.order ** a;
  let count = 0;
  for (let idx = 0; idx < span; idx++) {
    let t = idx;
    for (let j = 0; j < a; j++) {
      colors[j] = t % q.order;
      t = Math.floor(t / q.order);
    }
    let ok = true;
    for (const c of roles.crossings)
      if (q.op[colors[c.in]][colors[c.over]] !== colors[c.out]) {
        ok = false;
        break;
      }
    if (ok) count++;
  }
  return count;
};

{
  // Sweep: every table preset in the 0–6 crossing sections plus the curated
  // presets, filtered to diagrams the brute force can handle.
  const candidates = presets.filter(
    (p) =>
      !/^\d+ crossings$/.test(p.group) || Number(p.group.split(" ")[0]) <= 6,
  );
  let compared = 0;
  let skipped = 0;
  let mismatches = 0;
  for (const p of candidates) {
    let diagram;
    try {
      diagram = diagramOf(p);
    } catch {
      skipped++;
      continue;
    }
    if (!diagram.components?.length) {
      skipped++;
      continue;
    }
    if (diagram.crossings.length > 6) {
      skipped++;
      continue;
    }
    const roles = diagramArcs(diagram);
    if (!roles || !arcsValid(diagram, roles)) {
      check(`arc decomposition of ${p.name}`, false, "degenerate or invalid");
      continue;
    }
    const oneComponent = diagram.components.length === 1;
    if (
      oneComponent &&
      diagram.crossings.length &&
      roles.arcs.length !== diagram.crossings.length
    ) {
      check(
        `arc count of ${p.name}`,
        false,
        `${roles.arcs.length} arcs vs ${diagram.crossings.length} crossings`,
      );
    }
    if (oneComponent && diagram.crossings.length) {
      const ins = roles.crossings.map((c) => c.in).sort((x, y) => x - y);
      const outs = roles.crossings.map((c) => c.out).sort((x, y) => x - y);
      const all = [...roles.arcs.keys()].sort((x, y) => x - y);
      if (
        JSON.stringify(ins) !== JSON.stringify(all) ||
        JSON.stringify(outs) !== JSON.stringify(all)
      )
        check(
          `arc in/out bijection of ${p.name}`,
          false,
          "an arc is missing from the in or out slots",
        );
    }
    const s = statsFor(diagram);
    for (const q of QUANDLES) {
      if (q.order ** roles.arcs.length > 200000) continue;
      const bf = BigInt(bruteForceCount(roles, q));
      const got = s.get(q.id).total;
      compared++;
      if (got === bf) continue;
      if (got === null) {
        // The DFS ran out of budget. For small counts that must not happen.
        if (bf <= 1000n) {
          mismatches++;
          console.log(
            `FAIL ${p.name} × ${q.id}: DFS budget exhausted but brute force says ${bf}`,
          );
        } else {
          console.log(
            `note ${p.name} × ${q.id}: budget exhausted, brute force ${bf}`,
          );
        }
        continue;
      }
      mismatches++;
      console.log(
        `FAIL ${p.name} × ${q.id}: linear/DFS says ${got}, brute force says ${bf}`,
      );
    }
  }
  check(
    `counting-path agreement on library diagrams (${compared} compared, ${skipped} skipped)`,
    mismatches === 0,
    `${mismatches} mismatches`,
  );
}

// ------------------------------------------------ 6. diagram invariance

{
  const pairs = [
    ["Trefoil", "Left trefoil"],
    ["Figure-eight", "Figure-eight mirror"],
    ["Bubbled trefoil", "Trefoil"],
    ["Stabilized trefoil", "Trefoil"],
    ["Conjugated figure-eight", "Figure-eight"],
    ["T(2,2) torus link", "Bubbled Hopf link"],
    ["Six-crossing weave", "Twisted six"],
    ["T(4,3)", "8_19"],
    ["T(5,3)", "10_124"],
  ];
  let bad = 0;
  for (const [na, nb] of pairs) {
    const sa = statsFor(diagramOf(findPreset(na)));
    const sb = statsFor(diagramOf(findPreset(nb)));
    for (const q of QUANDLES) {
      const ta = sa.get(q.id).total;
      const tb = sb.get(q.id).total;
      if (ta === tb) continue;
      if (ta === null || tb === null) {
        // One side hit the enumeration budget, the other did not: the search
        // tree depends on the diagram, so this is not a math disagreement —
        // but it must not hide a real one either, hence the note.
        console.log(
          `note invariance ${na} vs ${nb} × ${q.id}: ${ta} vs ${tb} (budget)`,
        );
        continue;
      }
      bad++;
      console.log(`FAIL invariance ${na} vs ${nb} × ${q.id}: ${ta} vs ${tb}`);
    }
  }
  check(
    "diagram invariance across same-knot pairs",
    bad === 0,
    `${bad} mismatches`,
  );
}
{
  // Pipeline invariance: the same knot from its Gauss code and its braid word.
  const pipelines = [
    ["3_1", "Trefoil"],
    ["4_1", "Figure-eight"],
    ["T(4,3)", "T(4,3)"],
  ];
  let bad = 0;
  for (const [gaussKey, braidKey] of pipelines) {
    const gp = findPreset(gaussKey);
    const bp = findPreset(braidKey);
    const sg = statsFor(diagramOf(gp));
    const sb = statsFor(diagramOf(bp, true));
    for (const q of QUANDLES) {
      const tg = sg.get(q.id).total;
      const tb = sb.get(q.id).total;
      if (tg !== tb && !(tg === null || tb === null)) {
        bad++;
        console.log(
          `FAIL pipeline ${gaussKey} vs ${braidKey} × ${q.id}: ${tg} vs ${tb}`,
        );
      }
    }
  }
  check("gauss-vs-braid pipeline invariance", bad === 0, `${bad} mismatches`);
}

// --------------------------------------------- 7. findQuandleColoring

{
  const big = diagramOf(findPreset("T(35,2)"));
  let t0 = performance.now();
  const sBig = statsFor(big);
  const statsMs = performance.now() - t0;
  check(
    `T(35,2): all stats computed in ${statsMs.toFixed(0)}ms`,
    statsMs < 5000,
  );
  const linearOk = ["R3", "R12"].every((id) => sBig.get(id).total !== null);
  check("T(35,2): linear counts exact", linearOk);
  for (const id of ["R3", "R12", "S3"]) {
    const q = QUANDLES.find((x) => x.id === id);
    t0 = performance.now();
    const fc = findQuandleColoring(big, q);
    const ms = performance.now() - t0;
    const roles = diagramArcs(big);
    const valid =
      fc.colors === null ||
      (fc.colors.length === roles.arcs.length &&
        roles.crossings.every(
          (c) => q.op[fc.colors[c.in]][fc.colors[c.over]] === fc.colors[c.out],
        ) &&
        !fc.colors.every((v) => v === fc.colors[0]));
    check(
      `T(35,2) × ${id}: coloring resolved in ${ms.toFixed(0)}ms`,
      valid && ms < 2000,
    );
  }
}

// --------------------------------------- 8. linearColoringCount stress

{
  const bruteMatrix = (M, n) => {
    const cols = M[0]?.length ?? 0;
    const x = new Array(cols).fill(0);
    let count = 0;
    const span = n ** cols;
    for (let idx = 0; idx < span; idx++) {
      let t = idx;
      for (let j = 0; j < cols; j++) {
        x[j] = t % n;
        t = Math.floor(t / n);
      }
      let ok = true;
      for (const row of M) {
        let sum = 0;
        for (let j = 0; j < cols; j++) sum += row[j] * x[j];
        if (((sum % n) + n) % n !== 0) {
          ok = false;
          break;
        }
      }
      if (ok) count++;
    }
    return BigInt(count);
  };
  let bad = 0;
  let rand = 12345;
  const rnd = (m) => (rand = (rand * 1103515245 + 12345) & 0x7fffffff) % m;
  for (let iter = 0; iter < 400; iter++) {
    const rows = 1 + rnd(3);
    const cols = 1 + rnd(3);
    const n = 2 + rnd(6);
    const M = Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => rnd(9) - 4),
    );
    const got = linearColoringCount(M, n);
    const want = bruteMatrix(M, n);
    if (got !== want) {
      bad++;
      console.log(
        `FAIL random matrix ${JSON.stringify(M)} mod ${n}: ${got} vs ${want}`,
      );
    }
  }
  check("linearColoringCount vs brute force on 400 random matrices", bad === 0);
  const zero = [
    [0, 0],
    [0, 0],
  ];
  check(
    "linearColoringCount: zero matrix 2×2 mod 4 = 16",
    linearColoringCount(zero, 4) === 16n,
  );
  check(
    "linearColoringCount: [[2]] mod 4 = 2",
    linearColoringCount([[2]], 4) === 2n,
  );
  check(
    "linearColoringCount: diag(2,3) mod 6 = 6",
    linearColoringCount(
      [
        [2, 0],
        [0, 3],
      ],
      6,
    ) === 6n,
  );
}

// ------------------------------------------------- 9. colorCurves mode

{
  const trefoil = diagramOf(findPreset("Trefoil"));
  const out = colorCurves(trefoil, { colorBy: "quandle", quandleId: "R3" });
  const shapeOk =
    Array.isArray(out) &&
    out.length === trefoil.components.length &&
    out.every(
      (curve) =>
        Array.isArray(curve) &&
        curve.length > 0 &&
        curve.every(
          (c) =>
            Array.isArray(c) &&
            c.length === 3 &&
            c.every((v) => Number.isFinite(v) && v >= 0 && v <= 1),
        ),
    );
  check(
    "colorCurves quandle mode: shape and RGB range on the trefoil",
    shapeOk,
  );
  const uniform = colorCurves(trefoil, { colorBy: "quandle", quandleId: "R5" });
  const picked = [0.35, 0.72, 1.0];
  check(
    "colorCurves quandle mode: constant-only renders the picked color exactly",
    Array.isArray(uniform) &&
      uniform.every((curve) =>
        curve.every((c) => c.every((v, k) => Math.abs(v - picked[k]) < 1e-9)),
      ),
  );
  // Quandle coloring is the default mode: no options behaves like the mode.
  const dflt = colorCurves(trefoil);
  check(
    "colorCurves defaults to quandle coloring",
    Array.isArray(dflt) &&
      JSON.stringify(dflt) ===
        JSON.stringify(colorCurves(trefoil, { colorBy: "quandle" })),
  );
  // The palette rotates around the picked color's hue by golden-angle steps,
  // keeping its saturation and value; element 0 is the picked color itself.
  const pal0 = quandlePaletteColor(picked, 0);
  const pal1 = quandlePaletteColor(picked, 1);
  check(
    "quandlePaletteColor: element 0 is the picked color, element 1 differs",
    pal0.every((v, k) => Math.abs(v - picked[k]) < 1e-9) &&
      JSON.stringify(pal1) !== JSON.stringify(pal0),
  );
  check(
    "color-by options no longer include an off mode",
    !COLOR_BY_OPTIONS.some((o) => o.value === "none"),
  );
  const big = diagramOf(findPreset("T(35,2)"));
  const bigOut = colorCurves(big, { colorBy: "quandle", quandleId: "R3" });
  check(
    "colorCurves quandle mode on T(35,2)",
    Array.isArray(bigOut) && bigOut.length === big.components.length,
  );
  const unk = colorCurves(unknotDiagram, {
    colorBy: "quandle",
    quandleId: "R3",
  });
  check(
    "colorCurves quandle mode on the crossing-less unknot",
    Array.isArray(unk) && unk.length === 1 && unk[0].length > 0,
  );
}

// ------------------------------------------------- 10. auto quandle pick

{
  // The rule: the first built-in in list order that colors the diagram
  // non-trivially. Trefoil -> R3; figure-eight -> R5, since its R3 and R4
  // colorings are constant-only (det 5) and R5 has 25.
  const trefoil = diagramOf(findPreset("Trefoil"));
  const fig8 = diagramOf(findPreset("Figure-eight"));
  check("autoQuandleId: trefoil picks R3", autoQuandleId(trefoil) === "R3");
  check("autoQuandleId: figure-eight picks R5", autoQuandleId(fig8) === "R5");
  check(
    "autoQuandleId: deterministic across fresh diagrams",
    autoQuandleId(diagramOf(findPreset("Trefoil"))) ===
      autoQuandleId(diagramOf(findPreset("Trefoil"))),
  );
  // Knots with determinant 1 fall back to R3: the unknot, and T(5,3),
  // whose Fox, S3, D4 and Q8 colorings are all constant (its S3 total of
  // 6 was cross-checked against an independent arc-by-arc enumeration).
  // Knots the built-in table misses but whose determinant is not 1 wear
  // the finest modulus the determinant permits — checked in section 11.
  check(
    "autoQuandleId: unknot falls back to R3",
    autoQuandleId(unknotDiagram) === "R3",
  );
  check(
    "autoQuandleId: T(5,3) (no non-constant built-in coloring) falls back to R3",
    autoQuandleId(diagramOf(findPreset("T(5,3)"))) === "R3",
  );
  // The picker offers "auto" first, then every built-in in list order.
  const opts = quandleOptions();
  check(
    "quandleOptions: auto first, then every built-in",
    opts[0].value === "auto" &&
      opts.length === QUANDLES.length + 1 &&
      opts.slice(1).every((o, i) => o.value === QUANDLES[i].id),
  );
  // colorCurves resolves "auto" per diagram: same colors as the explicit
  // pick, and the same as passing no quandleId at all (the default).
  const autoT = colorCurves(trefoil, {
    colorBy: "quandle",
    quandleId: "auto",
  });
  const r3T = colorCurves(trefoil, { colorBy: "quandle", quandleId: "R3" });
  check(
    "colorCurves: auto matches the explicit quandle on the trefoil",
    JSON.stringify(autoT) === JSON.stringify(r3T),
  );
  const autoF = colorCurves(fig8, { colorBy: "quandle", quandleId: "auto" });
  const r5F = colorCurves(fig8, { colorBy: "quandle", quandleId: "R5" });
  check(
    "colorCurves: auto matches the explicit quandle on the figure-eight",
    JSON.stringify(autoF) === JSON.stringify(r5F),
  );
  check(
    "colorCurves: default quandleId is auto",
    JSON.stringify(colorCurves(fig8)) === JSON.stringify(autoF),
  );
  // The finest modulus the determinant permits wears the most hues: 8₁₁
  // (det 27) renders R₂₇, and the densest sample of its space fills all
  // eight arcs. Links have no determinant theorem, and their dihedral
  // spaces can be rigid — L6n1's Fox colorings wear two values at every
  // modulus — so its auto pick is the densest quandle tried, D₄.
  const eightEleven = diagramOf(findPreset("8_11"));
  check(
    "autoQuandleId: 8_11 wears the finest modulus R27",
    autoQuandleId(eightEleven) === "R27",
  );
  const fc811 = findQuandleColoring(eightEleven, quandle("R27"));
  check(
    "8_11 under R27 wears eight hues on eight arcs",
    !!fc811.colors && new Set(fc811.colors).size === 8,
  );
  const l6n1 = diagramOf(findPreset("L6n1"));
  check(
    "autoQuandleId: L6n1 falls back to the densest quandle D4",
    autoQuandleId(l6n1) === "D4",
  );
  const fcL6 = findQuandleColoring(l6n1, quandle("D4"));
  check(
    "L6n1 under D4 wears six hues on six arcs",
    !!fcL6.colors && new Set(fcL6.colors).size === 6,
  );
}

// ---------------------------------- 11. determinant & dihedral discovery

{
  // An independent determinant: cofactor expansion of the same reduced
  // minor, a different algorithm from the Bareiss elimination in
  // foxDeterminant. Cheap only for small diagrams, which is exactly the
  // range where known values exist to pin it down.
  const minorDet = (M) => {
    const n = M.length;
    if (n === 0) return 1;
    let s = 0;
    for (let j = 0; j < n; j++) {
      const sub = M.slice(1).map((r) => [...r.slice(0, j), ...r.slice(j + 1)]);
      s += (j % 2 === 0 ? 1 : -1) * M[0][j] * minorDet(sub);
    }
    return s;
  };
  const cofactorDet = (diagram) => {
    const roles = diagramArcs(diagram);
    const rows = roles.crossings.length;
    if (!rows || rows !== roles.arcs.length || rows < 2) return null;
    const M = roles.crossings.map((c) => {
      const row = new Array(rows).fill(0);
      row[c.in] += 1;
      row[c.over] -= 2;
      row[c.out] += 1;
      return row;
    });
    return Math.abs(
      minorDet(M.slice(0, rows - 1).map((r) => r.slice(0, rows - 1))),
    );
  };

  // Known determinants, both algorithms in agreement: the trefoil's 3 and
  // the figure-eight's 5 are classical; the rest were computed for the
  // constant-only report that motivated the discovery.
  const known = [
    ["Trefoil", 3],
    ["Figure-eight", 5],
    ["6_3", 13],
    ["7_3", 13],
    ["7_5", 17],
    ["8_2", 17],
    ["8_3", 17],
    ["8_4", 19],
    ["8_6", 23],
    ["8_7", 23],
  ];
  let bad = 0;
  for (const [key, want] of known) {
    const d = diagramOf(findPreset(key));
    const got = foxDeterminant(diagramArcs(d));
    const indep = cofactorDet(d);
    if (got !== want || indep !== want) {
      bad++;
      console.log(
        `FAIL determinant ${key}: fox=${got} cofactor=${indep}, known ${want}`,
      );
    }
  }
  check(
    "Fox determinant matches known values, two independent algorithms",
    bad === 0,
    `${bad} mismatches`,
  );

  // The discovery criterion is arithmetic: non-constant R_n colorings
  // exist exactly when gcd(n, det) > 1, so the smallest such n ≥ 3 is the
  // modulus the auto pick must find for a knot no built-in colors.
  const discovery = [
    ["6_3", 13, "R13"],
    ["7_3", 13, "R13"],
    ["7_5", 17, "R17"],
    ["8_2", 17, "R17"],
    ["8_3", 17, "R17"],
    ["8_4", 19, "R19"],
    ["8_6", 23, "R23"],
    ["8_7", 23, "R23"],
  ];
  bad = 0;
  for (const [key, det, want] of discovery) {
    const d = diagramOf(findPreset(key));
    if (foxDeterminant(diagramArcs(d)) !== det) {
      bad++;
      console.log(`FAIL discovery ${key}: determinant is not ${det}`);
      continue;
    }
    const auto = autoQuandleId(d);
    if (auto !== want) {
      bad++;
      console.log(`FAIL discovery ${key}: auto picks ${auto}, want ${want}`);
      continue;
    }
    const q = quandle(want);
    const fc = findQuandleColoring(d, q);
    const roles = diagramArcs(d);
    const valid =
      fc.colors !== null &&
      !fc.colors.every((v) => v === fc.colors[0]) &&
      roles.crossings.every(
        (c) => q.op[fc.colors[c.in]][fc.colors[c.over]] === fc.colors[c.out],
      );
    if (!valid) {
      bad++;
      console.log(`FAIL discovery ${key} × ${want}: coloring invalid`);
    }
    // The stats panel must list the discovered quandle too, with an exact
    // count: a positive power of the modulus (the kernel mod n has dimension
    // ≥ 2 because n divides the determinant).
    const row = quandleColoringStats(d).find((r) => r.quandle.id === want);
    const order = BigInt(q.order);
    if (
      !row ||
      !(row.total > order) ||
      row.nonConstant <= 0n ||
      row.total % order !== 0n
    ) {
      bad++;
      console.log(`FAIL discovery ${key} × ${want}: stats row wrong`);
    }
  }
  check(
    "determinant discovery: the reported knots pick and color with the modulus their determinant admits",
    bad === 0,
    `${bad} failures`,
  );

  // Discovered quandles are quandles: the same axioms as the built-ins.
  bad = 0;
  for (const n of [13, 17, 19, 23, 109]) {
    const q = quandle(`R${n}`);
    if (!q || q.order !== n) {
      bad++;
      console.log(`FAIL quandle(R${n}) does not resolve`);
      continue;
    }
    for (let x = 0; x < n; x++) if (q.op[x][x] !== x) bad++;
    for (let x = 0; x < n; x++)
      for (let y = 0; y < n; y++)
        for (let z = 0; z < n; z++)
          if (q.op[q.op[x][y]][z] !== q.op[q.op[x][z]][q.op[y][z]]) bad++;
    for (let y = 0; y < n; y++) {
      const seen = new Set();
      for (let x = 0; x < n; x++) seen.add(q.op[x][y]);
      if (seen.size !== n) bad++;
    }
  }
  check("discovered dihedral quandles satisfy the axioms", bad === 0);

  // Library sweep: every preset up to 8 crossings. The auto pick must end
  // in a real non-constant coloring, unless the diagram is a knot of
  // determinant 1 (no R_n colors it at all — the honest monochrome case).
  // Knot determinants must also come out odd, as Δ_K(−1) ≡ 1 (mod 2)
  // forces; link minors carry no such parity.
  const small = presets.filter(
    (p) =>
      !/^\d+ crossings$/.test(p.group) || Number(p.group.split(" ")[0]) <= 8,
  );
  let swept = 0;
  let uncolored = 0;
  bad = 0;
  for (const p of small) {
    let d;
    try {
      d = diagramOf(p);
    } catch {
      continue;
    }
    if (!d.components?.length || !d.crossings.length) continue;
    const roles = diagramArcs(d);
    if (!roles) continue;
    swept++;
    const det = foxDeterminant(roles);
    if (d.components.length === 1 && det !== null && det % 2 === 0) {
      bad++;
      console.log(`FAIL sweep ${p.name}: even knot determinant ${det}`);
    }
    const q = quandle(autoQuandleId(d));
    const fc = q ? findQuandleColoring(d, q) : null;
    if (fc?.colors) continue;
    if (d.components.length === 1 && det === 1) {
      uncolored++; // determinant 1: genuinely constant-only, by design
      continue;
    }
    bad++;
    console.log(
      `FAIL sweep ${p.name}: auto=${q?.id} colored=${!!fc?.colors} det=${det}`,
    );
  }
  check(
    `library sweep ≤8 crossings: auto pick colors every knot unless det = 1 (${swept} swept, ${uncolored} det-1)`,
    bad === 0,
    `${bad} failures`,
  );
}

// ------------------------------------------- 12. Gauss -> verified braid

{
  let verified = 0;
  let missing = 0;
  let bad = 0;
  for (const id of ["3_1", "4_1", "6_2", "8_2", "8_5", "10_9", "8_9", "L6a2"]) {
    const p = presets.find((x) => x.id === id);
    if (!p?.gauss) continue;
    const comps = parseGauss(p.gauss, {
      maxCrossings: TABLE_MAX_CROSSINGS,
    }).tokens;
    const derived = gaussToBraid(comps);
    if (!derived) {
      missing++; // no verified word — reported, never guessed
      continue;
    }
    verified++;
    const source = diagramOf(p);
    const closure = braidToDiagram(derived.tokens, "derived");
    const sa = statsFor(source);
    const sb = statsFor(closure);
    if (
      foxDeterminant(diagramArcs(source)) !==
        foxDeterminant(diagramArcs(closure)) ||
      QUANDLES.some((q) => total(sa, q.id) !== total(sb, q.id)) ||
      gaussToBraid(comps)?.text !== derived.text
    ) {
      bad++;
      console.log(`FAIL Gauss->braid ${id}: invariant or determinism mismatch`);
    }
  }
  check(
    `Gauss -> braid: ${verified} verified words match invariants, ${missing} unreported`,
    bad === 0 && verified > 0,
    `${bad} failures`,
  );
}

// ------------------------------------------- 13. Braid -> verified Gauss

{
  let verified = 0;
  let missing = 0;
  let bad = 0;
  for (const word of [
    "1 1 1",
    "1 -2 1 -2",
    "1 1 1 1 -1",
    "1 1 2 -1 -2 2",
    "1 -1 1 1",
    "-1 4 -3 1 -5 6 -2 3 -4 2 -6 5",
  ]) {
    const tokens = parseBraid(word).tokens;
    const derived = braidToGauss(tokens);
    if (!derived) {
      missing++; // invalid, unrealizable, or failed verification
      continue;
    }
    verified++;
    const source = braidToDiagram(tokens, "source");
    const closure = gaussToDiagram(
      parseGauss(derived.text, { maxCrossings: TABLE_MAX_CROSSINGS }).tokens,
      "derived",
    );
    const sa = statsFor(source);
    const sb = statsFor(closure);
    if (
      foxDeterminant(diagramArcs(source)) !==
        foxDeterminant(diagramArcs(closure)) ||
      QUANDLES.some((q) => total(sa, q.id) !== total(sb, q.id)) ||
      braidToGauss(tokens)?.text !== derived.text
    ) {
      bad++;
      console.log(
        `FAIL braid->Gauss ${word}: invariant or determinism mismatch`,
      );
    }
  }
  check(
    `Braid -> Gauss: ${verified} verified codes match invariants, ${missing} unreported`,
    bad === 0 && verified > 0,
    `${bad} failures`,
  );
}

// ------------------------------------------- 14. PD code input

// Generate a PD code from a Gauss code: the arc leaving a visit is that
// visit's serial number, and each crossing lists [under-in, over-in,
// under-out, over-out].
const pdFromComps = (comps) => {
  const serial = new Map();
  let next = 1;
  const at = new Map();
  comps.forEach((list, ci) =>
    list.forEach((v, pos) => {
      serial.set(v, next++);
      at.set(v, { ci, pos });
    }),
  );
  const previous = (v) => {
    const { ci, pos } = at.get(v);
    const list = comps[ci];
    return serial.get(list[(pos - 1 + list.length) % list.length]);
  };
  const entries = [];
  for (let k = 1; k <= Math.max(...comps.flat().map((v) => v.cross)); k++) {
    const visits = comps.flat().filter((v) => v.cross === k);
    const under = visits.find((v) => v.sign < 0);
    const over = visits.find((v) => v.sign > 0);
    entries.push([
      previous(under),
      previous(over),
      serial.get(under),
      serial.get(over),
    ]);
  }
  return entries.map((e) => `X[${e.join(", ")}]`).join(" ");
};

{
  let checked = 0;
  let bad = 0;
  for (const id of ["3_1", "4_1", "6_2", "8_2", "L6a2", "L8a5"]) {
    const p = presets.find((x) => x.id === id);
    if (!p?.gauss) continue;
    const comps = parseGauss(p.gauss, {
      maxCrossings: TABLE_MAX_CROSSINGS,
    }).tokens;
    const parsed = parsePD(pdFromComps(comps));
    if (parsed.state !== "ok") {
      bad++;
      console.log(`FAIL PD ${id}: ${parsed.error ?? parsed.hint}`);
      continue;
    }
    const source = diagramOf(p);
    const diagram = gaussToDiagram(parsed.tokens, "pd");
    const sa = statsFor(source);
    const sb = statsFor(diagram);
    if (
      diagram.components.length !== source.components.length ||
      foxDeterminant(diagramArcs(diagram)) !==
        foxDeterminant(diagramArcs(source)) ||
      QUANDLES.some((q) => total(sa, q.id) !== total(sb, q.id))
    ) {
      bad++;
      console.log(`FAIL PD ${id}: invariant mismatch`);
    }
    checked++;
  }
  check(
    `PD code input: ${checked} round trips match components and invariants`,
    bad === 0 && checked > 0,
    `${bad} failures`,
  );
}

// ------------------------------------------- 15. DT code input

const dtFromComps = (comps) => {
  const visits = comps.flat();
  const partner = new Map();
  visits.forEach((v, i) =>
    partner.set(v.cross, [...(partner.get(v.cross) ?? []), i]),
  );
  return visits
    .map((v, i) => {
      if (i % 2) return null;
      const [p] = partner.get(v.cross).filter((k) => k !== i);
      return visits[p].sign > 0 ? -(p + 1) : p + 1;
    })
    .filter((n) => n !== null);
};

{
  let checked = 0;
  let bad = 0;
  for (const id of ["3_1", "4_1", "5_1", "6_2", "8_2", "9_2"]) {
    const p = presets.find((x) => x.id === id);
    if (!p?.gauss) continue;
    const comps = parseGauss(p.gauss, {
      maxCrossings: TABLE_MAX_CROSSINGS,
    }).tokens;
    const parsed = parseDT(`[${dtFromComps(comps).join(", ")}]`);
    if (parsed.state !== "ok") {
      bad++;
      console.log(`FAIL DT ${id}: ${parsed.error ?? parsed.hint}`);
      continue;
    }
    const source = diagramOf(p);
    const diagram = gaussToDiagram(parsed.tokens, "dt");
    const sa = statsFor(source);
    const sb = statsFor(diagram);
    if (
      foxDeterminant(diagramArcs(diagram)) !==
        foxDeterminant(diagramArcs(source)) ||
      QUANDLES.some((q) => total(sa, q.id) !== total(sb, q.id))
    ) {
      bad++;
      console.log(`FAIL DT ${id}: invariant mismatch`);
    }
    checked++;
  }
  check(
    `DT code input: ${checked} round trips match invariants`,
    bad === 0 && checked > 0,
    `${bad} failures`,
  );
}

// ------------------------------------------- 16. Conway input

{
  const conwayOf = new Map(katlasKnots.map((k) => [k.id ?? k.name, k.conway]));
  let checked = 0;
  let bad = 0;
  for (const id of ["3_1", "4_1", "5_2", "6_2", "6_3", "9_1"]) {
    const p = presets.find((x) => x.id === id);
    const conv = conwayOf.get(id);
    if (!p || !conv) continue;
    const parsed = parseConway(conv);
    if (parsed.state !== "ok") {
      bad++;
      console.log(`FAIL Conway ${id}: ${parsed.error ?? parsed.hint}`);
      continue;
    }
    const source = diagramOf(p);
    const closure = braidToDiagram(parsed.tokens, "conway");
    const sa = statsFor(source);
    const sb = statsFor(closure);
    if (
      foxDeterminant(diagramArcs(closure)) !==
        foxDeterminant(diagramArcs(source)) ||
      QUANDLES.some((q) => total(sa, q.id) !== total(sb, q.id))
    ) {
      bad++;
      console.log(`FAIL Conway ${id}: invariant mismatch`);
    }
    checked++;
  }
  check(
    `Conway input: ${checked} verified expressions match invariants`,
    bad === 0 && checked > 0,
    `${bad} failures`,
  );
}

// ------------------------------------------- 17. Notation conversions

{
  const trefoil = {
    gauss: "-1, 3, -2, 1, -3, 2",
    braid: "1 1 1",
    pd: "X[6, 3, 1, 4] X[4, 1, 5, 2] X[2, 5, 3, 6]",
    dt: "[4, 6, 2]",
    conway: "[3]",
  };
  const source = diagramOf(findPreset("Trefoil"));
  const sa = statsFor(source);
  const sd = foxDeterminant(diagramArcs(source));
  let bad = 0;
  let checked = 0;
  for (const from of NOTATIONS)
    for (const to of NOTATIONS) {
      if (from === to) continue;
      const result = convertNotation(from, to, trefoil[from]);
      if (result.state !== "ok") {
        bad++;
        console.log(`FAIL convert ${from}->${to}: ${result.reason}`);
        continue;
      }
      const d = ["gauss", "pd", "dt"].includes(to)
        ? gaussToDiagram(result.tokens, "converted")
        : braidToDiagram(result.tokens, "converted");
      const sb = statsFor(d);
      if (
        foxDeterminant(diagramArcs(d)) !== sd ||
        QUANDLES.some((q) => total(sa, q.id) !== total(sb, q.id))
      ) {
        bad++;
        console.log(`FAIL convert ${from}->${to}: invariant mismatch`);
      }
      checked++;
    }
  const link = convertNotation("gauss", "dt", findPreset("L6a2").gauss);
  if (link.state !== "failed") {
    bad++;
    console.log("FAIL convert: DT for a link should be reported, not guessed");
  }
  check(
    `Notation conversions: ${checked}/20 trefoil pairs verified, link DT refused`,
    bad === 0 && checked === 20,
    `${bad} failures`,
  );
}

console.log(
  failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`,
);
process.exit(failures === 0 ? 0 : 1);
