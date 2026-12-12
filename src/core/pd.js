// PD (planar diagram / SnapPy) code input.
//
//   X[1,4,2,5] X[3,5,4,6] X[5,2,6,3]
//
// Each crossing lists four incident arc labels. The primary slot order is
// [under-in, over-in, under-out, over-out]; the variant that swaps the two
// over slots is also tried, since references differ on the counterclockwise
// ordering. A code is accepted only if tracing the strands yields a valid,
// planar Gauss code, so an unsupported convention cannot silently produce a
// different knot.

import { parseGauss, TABLE_MAX_CROSSINGS } from "./gauss.js";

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

const CROSSING = /X?\s*\[\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\]/g;

/** True for text that looks like it is meant to be a PD code. */
export function isPDText(raw) {
  return /^\s*(?:X\s*)?\[/.test(String(raw ?? ""));
}

function readCrossings(raw) {
  const text = String(raw ?? "");
  const crossings = [];
  let last = 0;
  for (const match of text.matchAll(CROSSING)) {
    if (text.slice(last, match.index).replace(/[\s,]|X/gi, "").length)
      return { error: "Only X[a, b, c, d] crossing lists are allowed" };
    crossings.push(match.slice(1, 5).map(Number));
    last = match.index + match[0].length;
  }
  if (text.slice(last).replace(/[\s,]|X/gi, "").length)
    return { error: "Only X[a, b, c, d] crossing lists are allowed" };
  if (!crossings.length) return { incomplete: true };
  return { crossings };
}

// Trace the strands through the crossings. At a crossing, arriving on an
// under arc leaves on the other under arc, and likewise for over arcs; the
// visit's sign records which strand passed.
function trace(slots) {
  const ends = new Map();
  slots.forEach((arcs, k) =>
    arcs.forEach((arc, slot) => {
      const list = ends.get(arc) ?? [];
      list.push({ k, slot });
      ends.set(arc, list);
    }),
  );
  for (const [arc, list] of ends) if (list.length !== 2) return null;
  for (const arcs of slots) if (new Set(arcs).size !== 4) return null;

  const opposite = (slot) => (slot + 2) % 4; // under-in↔under-out, over-in↔over-out
  const seen = new Set();
  const comps = [];
  // Only incoming slots start a strand pass; the outgoing slots belong to
  // the same pass and must not add a second visit to the Gauss code.
  for (let start = 0; start < slots.length; start++)
    for (const slot of [0, 1]) {
      const key = `${start}:${slot}`;
      if (seen.has(key)) continue;
      const list = [];
      let k = start;
      let s = slot;
      while (!seen.has(`${k}:${s}`)) {
        seen.add(`${k}:${s}`);
        if (s === 0 || s === 1)
          list.push({ cross: k + 1, sign: s === 1 ? 1 : -1 });
        const out = opposite(s);
        const [other] = ends
          .get(slots[k][out])
          .filter((e) => e.k !== k || e.slot !== out);
        if (!other) return null;
        k = other.k;
        s = other.slot;
      }
      comps.push(list);
    }
  return comps;
}

function toText(comps) {
  return comps
    .map(
      (list) =>
        `{${list.map((v) => `${v.sign > 0 ? "" : "-"}${v.cross}`).join(", ")}}`,
    )
    .join(", ");
}

/**
 * @param {string} raw
 * @returns {{state:string, tokens:Array, error:string|null, hint:string|null,
 *   text?:string}} tokens are validated Gauss components, so the existing
 *   diagram builders can consume a PD link unchanged.
 */
export function parsePD(raw) {
  const read = readCrossings(raw);
  if (read.incomplete) return incomplete("Keep typing crossing lists…");
  if (read.error) return invalid(read.error);
  for (const variant of [0, 1]) {
    const slots = read.crossings.map(([a, b, c, d]) =>
      variant ? [a, d, c, b] : [a, b, c, d],
    );
    const comps = trace(slots);
    if (!comps) continue;
    const text = toText(comps);
    const parsed = parseGauss(text, { maxCrossings: TABLE_MAX_CROSSINGS });
    if (parsed.state === "ok")
      return {
        state: "ok",
        tokens: parsed.tokens,
        error: null,
        hint: null,
        text,
      };
  }
  return invalid("These crossings do not trace to a planar link diagram");
}
