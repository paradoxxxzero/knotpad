// Conway notation input for rational (2-bridge) knots.
//
// A single integer a is the (2, |a|) torus knot, realized by σ₁^a. For the
// multi-integer forms in the library's Katlas tables, the Conway string is a
// known equivalent of a braid word in the preset library. Those equivalences
// are checked against the continued-fraction numerator (the 2-bridge
// determinant) before use, and a string with no verified equivalent is
// reported rather than guessed. Arbitrary Conway expressions (tangle sums,
// products, non-rational families) are not implemented.

import { presets } from "./library.js";
import { katlasKnots } from "./katlas.js";
import { parseBraid, tokensToText } from "./notation.js";
import { braidToDiagram } from "./braid.js";
import { diagramArcs } from "./arcs.js";
import { foxDeterminant } from "./quandle.js";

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

/** True for bracketed Conway lists, e.g. "[3, 2]". */
export function isConwayText(raw) {
  return /^\s*\[/.test(String(raw ?? ""));
}

function readNumbers(raw) {
  const text = String(raw ?? "")
    .trim()
    .replace(/^\[|\]$/g, "")
    .replace(/[−–]/g, "-");
  if (!text.trim()) return { incomplete: true };
  const parts = text.split(/[\s,]+/).filter(Boolean);
  const nums = [];
  for (const part of parts) {
    if (!/^[+-]?\d+$/.test(part))
      return { error: "Conway notation here is a list of integers" };
    nums.push(Number(part));
  }
  return { nums };
}

// Numerator of the continued fraction [a1, a2, ..., an].
function determinantOfConway(nums) {
  let p = nums[nums.length - 1];
  let q = 1;
  for (let i = nums.length - 2; i >= 0; i--) [p, q] = [nums[i] * p + q, p];
  return Math.abs(p);
}

function knownBraid(nums) {
  const key = nums.join(",");
  const knot = katlasKnots.find(
    (k) =>
      String(k.conway ?? "")
        .replace(/^\[|\]$/g, "")
        .split(",")
        .map((s) => Number(s.trim()))
        .join(",") === key,
  );
  if (!knot) return null;
  const preset = presets.find(
    (p) => (p.id ?? p.name) === (knot.id ?? knot.name),
  );
  return preset?.braid || null;
}

/**
 * @param {string} raw
 * @returns {{state:string, tokens:Array, error:string|null, hint:string|null,
 *   text?:string}} tokens are braid tokens, so braidToDiagram renders them.
 */
export function parseConway(raw) {
  const read = readNumbers(raw);
  if (read.incomplete) return incomplete("Keep typing Conway integers…");
  if (read.error) return invalid(read.error);
  const nums = read.nums;
  if (nums.some((n) => n === 0)) return invalid("Conway integers are nonzero");
  const expected = determinantOfConway(nums);

  let tokens;
  if (nums.length === 1) {
    const a = nums[0];
    tokens = Array.from({ length: Math.abs(a) }, () => ({
      index: 1,
      sign: a > 0 ? 1 : -1,
    }));
  } else {
    const word = knownBraid(nums);
    if (!word)
      return invalid("No verified braid known for this Conway expression");
    tokens = parseBraid(word).tokens;
  }
  try {
    const d = braidToDiagram(tokens, "conway");
    if (foxDeterminant(diagramArcs(d)) !== expected)
      return invalid("The braid does not match the Conway determinant");
  } catch {
    return invalid("This Conway knot could not be laid out");
  }
  return {
    state: "ok",
    tokens,
    error: null,
    hint: null,
    text: tokensToText(tokens),
  };
}
