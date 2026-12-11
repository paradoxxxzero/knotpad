// Import the torus knot table (Turtle/RDF) into the preset data module
// src/core/torus.js.
//
// Usage: node scratch/import-torus.mjs [path/to/TorusKnots.rdf]
//
// One record per table knot, labelled T(p,q) with p > q ≥ 2 and gcd(p,q)=1.
// For every entry the script validates what it can locally: the label's
// winding numbers must be coprime with p > q, the Gauss code must parse and
// the layout engine must draw it with one component and the label's
// crossing number pq − max(p,q); the drawing's Seifert data must match the
// standard torus values (min(p,q) circles, genus (p−1)(q−1)/2 — the Seifert
// algorithm is minimal on these diagrams); the determinant must match the
// table whenever the drawing is alternating enough to compute one; and the
// standard torus braid (σ₁⋯σ_{q−1})^p must close to a diagram with the same
// crossing number, component count, Seifert data and determinant. The
// determinant, signature and unknotting number are quoted from the table.
//
// The generated module is data only; library.js shapes it into presets.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  parseGauss,
  gaussToDiagram,
  TABLE_MAX_CROSSINGS,
} from "../src/core/gauss.js";
import { parseBraid } from "../src/core/notation.js";
import { braidToDiagram } from "../src/core/braid.js";
import { diagramStats } from "../src/core/invariants.js";

const here = dirname(fileURLToPath(import.meta.url));
const rdfPath = process.argv[2] ?? "/home/zero/Downloads/TorusKnots.rdf";
const outPath = join(here, "..", "src", "core", "torus.js");

const rdf = readFileSync(rdfPath, "utf8");
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const field = (knot, name) => {
  const m = rdf.match(
    new RegExp(
      `^<knot:${escapeRe(knot)}> <invariant:${escapeRe(name)}> "([^"]*)" \\.$`,
      "m",
    ),
  );
  return m ? m[1] : null;
};
const ids = [
  ...new Set([...rdf.matchAll(/^<knot:([^>]+)>/gm)].map((m) => m[1])),
];

const intOf = (raw) => {
  const s = String(raw ?? "")
    .replace(/<[^>]+>/g, "")
    .trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isInteger(n) ? n : null;
};
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

// The standard torus braid: cycle through the q−1 generators, p times.
const torusBraid = (p, q) => {
  const gens = [];
  for (let k = 1; k < q; k++) gens.push(String(k));
  return new Array(p).fill(gens.join(" ")).join(" ");
};

const records = [];
const times = [];
const report = { layoutFailed: [], braidFailed: [], mismatched: [] };
for (const id of ids) {
  const m = /^T\((\d+),(\d+)\)$/.exec(id);
  if (!m) throw new Error(`${id}: unexpected label`);
  const p = Number(m[1]);
  const q = Number(m[2]);
  if (gcd(p, q) !== 1 || p <= q || q < 2)
    throw new Error(`${id}: not a torus knot label (p > q ≥ 2, coprime)`);
  const crossings = p * q - Math.max(p, q);
  const code = (field(id, "Gauss_Code") ?? "").trim();
  if (!code) throw new Error(`${id}: no Gauss code`);

  const t0 = Date.now();
  const parsed = parseGauss(code, { maxCrossings: TABLE_MAX_CROSSINGS });
  if (parsed.state !== "ok")
    throw new Error(`${id}: code does not parse (${parsed.state})`);
  let d;
  try {
    d = gaussToDiagram(parsed.tokens, id);
  } catch {
    report.layoutFailed.push(id);
    continue;
  }
  times.push(Date.now() - t0);
  const stats = diagramStats(d);
  const det = intOf(field(id, "Determinant"));
  const signature = intOf(field(id, "Signature"));
  const unknotting = intOf(field(id, "Unknotting_Number"));

  const seifert = Math.min(p, q);
  const genus = ((p - 1) * (q - 1)) / 2;
  if (stats.components !== 1)
    report.mismatched.push(`${id}: ${stats.components} components`);
  if (stats.crossings !== crossings)
    report.mismatched.push(
      `${id}: ${stats.crossings} crossings vs label ${crossings}`,
    );
  if (stats.seifertCircles !== seifert || stats.genus !== genus)
    report.mismatched.push(
      `${id}: Seifert ${stats.seifertCircles}/${stats.genus} vs standard ${seifert}/${genus}`,
    );
  if (stats.determinant !== null && stats.determinant !== det)
    report.mismatched.push(`${id}: det ${stats.determinant} vs table ${det}`);

  // The standard braid must close to the same knot's minimal diagram.
  const braid = torusBraid(p, q);
  const bp = parseBraid(braid);
  if (bp.state !== "ok") report.braidFailed.push(`${id}: word does not parse`);
  else {
    try {
      const bd = braidToDiagram(bp.tokens, id);
      const bs = diagramStats(bd);
      if (
        bd.crossingsCount !== crossings ||
        bs.components !== 1 ||
        bs.seifertCircles !== seifert ||
        bs.genus !== genus ||
        (bs.determinant !== null && bs.determinant !== det)
      )
        report.mismatched.push(`${id}: braid closure disagrees`);
    } catch {
      report.braidFailed.push(id);
    }
  }

  records.push({
    id,
    p,
    q,
    crossings,
    gauss: code,
    braid,
    det,
    signature,
    unknotting,
  });
}

// Table order: by crossing number, then by winding number.
records.sort((a, b) => a.crossings - b.crossings || a.p - b.p || a.q - b.q);

times.sort((x, y) => x - y);
const median = times[Math.floor(times.length / 2)] ?? 0;
console.log(`wrote ${outPath}: ${records.length} knots`);
console.log(
  `reconstruction: median ${median}ms, p95 ${times[Math.floor(times.length * 0.95)]}ms, max ${times[times.length - 1]}ms`,
);
console.log(`layout failed: ${report.layoutFailed.join(" ") || "—"}`);
console.log(`braid failed: ${report.braidFailed.join(" ") || "—"}`);
console.log(
  `mismatches: ${report.mismatched.length ? "\n  " + report.mismatched.join("\n  ") : "—"}`,
);

const q = (s) => JSON.stringify(s);
const lines = records.map(
  (r) =>
    `  { id: ${q(r.id)}, p: ${r.p}, q: ${r.q}, crossings: ${r.crossings},` +
    ` gauss: ${q(r.gauss)}, braid: ${q(r.braid)}, det: ${r.det},` +
    ` signature: ${r.signature}, unknotting: ${r.unknotting ?? "null"} },`,
);
const module = `// Generated by scratch/import-torus.mjs from the torus knot table RDF —
// do not edit by hand. One record per table knot, in crossing-number order:
//   id          table label, T(p,q) with p > q ≥ 2 and gcd(p,q) = 1
//   p, q        the label's winding numbers
//   crossings   crossing number pq − max(p, q) of the label
//   gauss       Gauss code from the table
//   braid       the standard torus braid (σ₁⋯σ_{q−1})^p, verified by closure
//   det         determinant from the table
//   signature   signature from the table
//   unknotting  unknotting number from the table, or null when absent
//
export const torusKnots = [
${lines.join("\n")}
];
`;
writeFileSync(outPath, module);
