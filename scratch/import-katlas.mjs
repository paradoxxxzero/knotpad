// Import the Rolfsen-table knot database (Turtle/RDF) into the preset data
// module src/core/katlas.js.
//
// Usage: node scratch/import-katlas.mjs [path/to/db.rdf]
//
// For every knot the script extracts the verifiable table facts (name,
// crossing number, Gauss code, braid word, determinant, signature, Seifert
// genus, Conway notation), validates what it can locally — the braid word
// must parse and close to a single component, the Conway notation must be a
// plain digit list whose sum is the crossing number — and attempts the Gauss
// reconstruction with the real engine. Knots whose code does not lay out
// (none in the current table except those without a code) get gauss: null so
// the library falls back to their braid word instead of freezing on a
// doomed search.
//
// The generated module is data only; library.js shapes it into presets.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { parseGauss, gaussToDiagram } from "../src/core/gauss.js";
import { parseBraid } from "../src/core/notation.js";
import { braidToDiagram } from "../src/core/braid.js";

const here = dirname(fileURLToPath(import.meta.url));
const rdfPath = process.argv[2] ?? "/home/zero/Downloads/db.rdf";
const outPath = join(here, "..", "src", "core", "katlas.js");

const rdf = readFileSync(rdfPath, "utf8");
const field = (knot, name) => {
  const m = rdf.match(
    new RegExp(`^<knot:${knot}> <invariant:${name}> "([^"]*)" \\.$`, "m"),
  );
  return m ? m[1] : null;
};
const ids = [
  ...new Set([...rdf.matchAll(/^<knot:(\d+_\d+)>/gm)].map((m) => m[1])),
];

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const subscript = (n) =>
  String(n)
    .split("")
    .map((d) => SUB[Number(d)])
    .join("");

// "<math>\\textrm{BR}(3,\\{-1,2,-1,2\\})</math>" → "-1 2 -1 2"; the empty
// word is written "\\{\\}" and maps to "". The braces around "BR" belong to
// \textrm, so anchor on the parenthesised argument list instead.
function braidFromDB(raw) {
  if (!raw) return null;
  const m = /\((\d+),\\+\{([-0-9,\s]*)\\+\}\)/.exec(raw);
  if (!m) return null;
  const words = m[2]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const w of words)
    if (!/^-?\d+$/.test(w)) throw new Error(`odd braid token "${w}"`);
  return words.join(" ");
}

// "<nowiki>[22]</nowiki>" → "[2, 2]". The database writes Conway notations
// in several shapes: plain digit runs ("[2112]"), comma-separated lists
// ("[3,3,2]"), and tangle forms with ".", ":", "*", parentheses ("[.2.20]",
// "[8*]", "[(3,2)(3,2)]"). Only the first two are kept, read as one list of
// single-digit terms (commas are just spacing), and only when two
// independent facts confirm the reading:
//   - the terms sum to the crossing number (each unit twist is a crossing);
//   - the knot is the numerator closure of the continued fraction, whose
//     determinant is the absolute numerator — matching the database.
// Everything else becomes null rather than risking a wrong label.
function conwayFromDB(raw, crossings, det) {
  if (!raw || det === null) return null;
  const inner = /^<nowiki>\[([0-9,]+)\]<\/nowiki>$/.exec(raw)?.[1];
  if (!inner) return null;
  const digits = inner
    .split("")
    .filter((c) => c !== ",")
    .map(Number);
  if (!digits.length || digits.some((d) => d < 1)) return null;
  const sum = digits.reduce((a, b) => a + b, 0);
  if (sum !== crossings) return null;
  // Continued fraction a1 + 1/(a2 + 1/(... + 1/an)) as an exact fraction.
  let num = BigInt(digits[digits.length - 1]);
  let den = 1n;
  for (let i = digits.length - 2; i >= 0; i--) {
    [num, den] = [BigInt(digits[i]) * num + den, num];
  }
  const g = num < 0n ? -gcd(num, den) : gcd(num, den);
  const p = num / g;
  if (Number(p) !== det && -Number(p) !== det) return null;
  return `[${digits.join(", ")}]`;
}

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

const intOf = (raw) => {
  const n = Number(String(raw ?? "").trim());
  return Number.isInteger(n) ? n : null;
};

const records = [];
const report = { noGauss: [], gaussFailed: [], braidFailed: [], conwayKept: 0 };
for (const id of ids) {
  const crossings = intOf(field(id, "Crossings"));
  if (crossings === null) throw new Error(`${id}: no crossing number`);
  const gauss = (field(id, "Gauss_Code") ?? "").trim() || null;
  const braid = braidFromDB(field(id, "BraidWord"));
  if (braid === null) throw new Error(`${id}: unparseable BraidWord`);

  // The braid must parse and close to a single-component diagram. The
  // unknot's empty word closes to a plain circle.
  let braidOk = braid === "" && crossings === 0;
  try {
    const parsed = parseBraid(braid);
    if (parsed.state === "ok") {
      const d = braidToDiagram(parsed.tokens);
      braidOk = d.components.length === 1;
    }
  } catch {
    braidOk = false;
  }
  if (!braidOk) {
    report.braidFailed.push(id);
    continue;
  }

  // Attempt the Gauss reconstruction with the real engine.
  let gaussOk = false;
  if (gauss) {
    try {
      const parsed = parseGauss(gauss);
      if (parsed.state === "ok") {
        gaussToDiagram(parsed.tokens, id);
        gaussOk = true;
      }
    } catch {
      gaussOk = false;
    }
    if (!gaussOk) report.gaussFailed.push(id);
  } else {
    report.noGauss.push(id);
  }

  const det = intOf(field(id, "Determinant"));
  const conway = conwayFromDB(field(id, "Conway_Notation"), crossings, det);
  if (conway) report.conwayKept++;
  records.push({
    id,
    // Table name: crossing number plain, table index subscripted ("10₁₆₅").
    name: `${crossings}${subscript(intOf(field(id, "Number")))}`,
    crossings,
    gauss: gaussOk ? gauss : null,
    braid,
    det,
    signature: intOf(field(id, "Signature")),
    genus: intOf(field(id, "3-Genus")),
    conway,
  });
}

// Rolfsen order: by crossing number, then table index.
records.sort((a, b) => {
  const [ac, ai] = a.id.split("_").map(Number);
  const [bc, bi] = b.id.split("_").map(Number);
  return ac - bc || ai - bi;
});

const q = (s) => JSON.stringify(s ?? null);
const lines = records.map(
  (r) =>
    `  { id: ${q(r.id)}, name: ${q(r.name)}, crossings: ${r.crossings},` +
    ` gauss: ${q(r.gauss)}, braid: ${q(r.braid)}, det: ${r.det},` +
    ` signature: ${r.signature}, genus: ${r.genus}, conway: ${q(r.conway)} },`,
);
const module = `// Generated by scratch/import-katlas.mjs from the Rolfsen-table RDF —
// do not edit by hand. One record per table knot, in Rolfsen order:
//   id        database key (crossing_number)
//   name      subscripted table name, e.g. "4₁"
//   crossings minimal crossing number of the knot
//   gauss     Gauss code, or null when reconstruction is unavailable
//             (the library then draws the braid word instead)
//   braid     braid word whose closure is the knot
//   det       determinant
//   signature signature
//   genus     Seifert genus
//   conway    Conway notation as digits, or null when not a plain list
//
export const katlasKnots = [
${lines.join("\n")}
];
`;
writeFileSync(outPath, module);

console.log(`wrote ${outPath}: ${records.length} knots`);
console.log(
  `conway kept: ${report.conwayKept} | no gauss code: ${report.noGauss.join(" ") || "—"}`,
);
console.log(
  `gauss reconstruction failed: ${report.gaussFailed.join(" ") || "—"}`,
);
console.log(`braid invalid: ${report.braidFailed.join(" ") || "—"}`);
