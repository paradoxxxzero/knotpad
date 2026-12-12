// Convert the current notation text into another notation for the same
// diagram. Gauss codes are the hub: PD and DT parse into Gauss components,
// braid words and Conway expressions parse into braid tokens, and the two
// verified bridges (gaussToBraid / braidToGauss) cross between them.
//
// A conversion is only returned after its text re-parses to a diagram with
// the source's Fox determinant and quandle coloring counts. Conversions that
// cannot be verified (e.g. DT for links, or Conway outside the library's
// rational knots) report failure instead of guessing.

import { gaussToDiagram, parseGauss, TABLE_MAX_CROSSINGS } from "./gauss.js";
import { parseBraid, tokensToText } from "./notation.js";
import { braidToDiagram } from "./braid.js";
import { parsePD } from "./pd.js";
import { parseDT } from "./dt.js";
import { parseConway } from "./conway.js";
import { braidToGauss, gaussToBraid } from "./gaussToBraid.js";
import { presets } from "./library.js";
import { katlasKnots } from "./katlas.js";
import { diagramArcs } from "./arcs.js";
import { QUANDLES, quandleColoringStats, foxDeterminant } from "./quandle.js";

export const NOTATIONS = ["gauss", "braid", "pd", "dt", "conway"];
export const NOTATION_NAMES = {
  gauss: "Gauss code",
  braid: "braid word",
  pd: "PD code",
  dt: "DT code",
  conway: "Conway",
};

const failed = (reason) => ({ state: "failed", reason });
const planar = (mode) => mode === "gauss" || mode === "pd" || mode === "dt";

export const compsToText = (comps) =>
  comps
    .map(
      (list) =>
        `{${list.map((v) => `${v.sign > 0 ? "" : "-"}${v.cross}`).join(", ")}}`,
    )
    .join(", ");

// Serialize the diagram's visit pairs into SnapPy-style crossing lists:
// [under-in, over-in, under-out, over-out] in visit serial numbers.
export function compsToPD(comps) {
  const serial = new Map();
  const at = new Map();
  let next = 1;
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
  const maxCross = Math.max(...comps.flat().map((v) => v.cross), 0);
  for (let k = 1; k <= maxCross; k++) {
    const visits = comps.flat().filter((v) => v.cross === k);
    const under = visits.find((v) => v.sign < 0);
    const over = visits.find((v) => v.sign > 0);
    if (!under || !over) return null;
    entries.push([
      previous(under),
      previous(over),
      serial.get(under),
      serial.get(over),
    ]);
  }
  return entries.map((e) => `X[${e.join(", ")}]`).join(" ");
}

// DT: the signed even label paired with each odd-numbered visit.
export function compsToDT(comps) {
  if (comps.length !== 1) return null; // DT codes are knots only
  const visits = comps[0];
  const partner = new Map();
  visits.forEach((v, i) =>
    partner.set(v.cross, [...(partner.get(v.cross) ?? []), i]),
  );
  const labels = [];
  for (let i = 0; i < visits.length; i += 2) {
    const [p] = partner.get(visits[i].cross).filter((k) => k !== i);
    labels.push(visits[p].sign > 0 ? -(p + 1) : p + 1);
  }
  return `[${labels.join(", ")}]`;
}

// Conway output: torus knots directly, otherwise an exact (up to cyclic
// rotation) braid-word equivalent from the library's rational-knot tables.
export function tokensToConway(tokens) {
  if (tokens.length && tokens.every((t) => t.index === 1))
    return `[${tokens[0].sign > 0 ? "" : "-"}${tokens.length}]`;
  const key = tokens.map((t) => `${t.sign > 0 ? "" : "-"}${t.index}`);
  const rotations = (a) =>
    a.map((_, shift) => [...a.slice(shift), ...a.slice(0, shift)].join(" "));
  const forms = new Set(rotations(key));
  for (const k of katlasKnots) {
    if (!k.conway) continue;
    const p = presets.find((x) => (x.id ?? x.name) === (k.id ?? k.name));
    if (!p?.braid) continue;
    const known = p.braid.trim().split(/\s+/);
    if (rotations(known).some((r) => forms.has(r))) return String(k.conway);
  }
  return null;
}

function parse(mode, text) {
  if (mode === "gauss")
    return parseGauss(text, { maxCrossings: TABLE_MAX_CROSSINGS });
  if (mode === "pd") return parsePD(text);
  if (mode === "dt") return parseDT(text);
  if (mode === "conway") return parseConway(text);
  return parseBraid(text);
}

const det = (d) => foxDeterminant(diagramArcs(d));
const coloring = (d) => {
  const stats = new Map(quandleColoringStats(d).map((x) => [x.quandle.id, x]));
  return QUANDLES.map((q) => `${q.id}:${stats.get(q.id)?.total ?? "?"}`).join(
    " ",
  );
};

/**
 * @param {string} from one of NOTATIONS
 * @param {string} to one of NOTATIONS
 * @param {string} text current notation text
 * @returns {{state:"ok", text:string, tokens:Array}|{state:"failed", reason:string}}
 */
export function convertNotation(from, to, text) {
  if (!NOTATIONS.includes(from) || !NOTATIONS.includes(to))
    return failed(`unknown notation ${from} or ${to}`);
  if (from === to)
    return { state: "ok", text, tokens: parse(from, text).tokens };
  const source = parse(from, text);
  if (source.state !== "ok") return failed("the current input does not parse");
  let sourceDiagram;
  try {
    sourceDiagram = planar(from)
      ? gaussToDiagram(source.tokens, "source")
      : braidToDiagram(source.tokens, "source");
  } catch {
    return failed("the current diagram cannot be reconstructed");
  }

  let comps = planar(from) ? source.tokens : null;
  let tokens = planar(from) ? null : source.tokens;
  const wantComps = planar(to);
  if (wantComps && !comps) {
    const bridged = braidToGauss(tokens);
    if (!bridged) return failed("no verified braid-to-Gauss conversion");
    comps = bridged.comps;
  }
  if (!wantComps && !tokens) {
    const bridged = gaussToBraid(comps);
    if (!bridged) return failed("no verified Gauss-to-braid conversion");
    tokens = bridged.tokens;
  }

  let output;
  let outTokens;
  if (to === "gauss") {
    output = compsToText(comps);
    outTokens = comps;
  } else if (to === "pd") {
    output = compsToPD(comps);
    outTokens = comps;
  } else if (to === "dt") {
    output = compsToDT(comps);
    outTokens = comps;
  } else if (to === "braid") {
    output = tokensToText(tokens);
    outTokens = tokens;
  } else {
    output = tokensToConway(tokens);
    outTokens = tokens;
  }
  if (!output) return failed(`no ${NOTATION_NAMES[to]} form found`);

  try {
    const reparsed = parse(to, output);
    if (reparsed.state !== "ok")
      return failed("the conversion did not re-parse");
    const target = planar(to)
      ? gaussToDiagram(reparsed.tokens, "target")
      : braidToDiagram(reparsed.tokens, "target");
    if (
      det(target) !== det(sourceDiagram) ||
      coloring(target) !== coloring(sourceDiagram)
    )
      return failed("the conversion failed invariant verification");
  } catch {
    return failed("the converted diagram could not be laid out");
  }
  return { state: "ok", text: output, tokens: outTokens };
}
