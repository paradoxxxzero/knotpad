// Dowker–Thistlethwaite code input (knots only: DT codes do not describe
// links). Traverse a diagram labeling visits 1..2n; each crossing pairs one
// odd and one even visit, and a negative even label means the even visit is
// an over-pass. The DT sequence lists those signed even labels for the odd
// visits 1, 3, ..., 2n-1.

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

/** True for bracketed DT lists; bare even-number lists are ambiguous with braid words. */
export function isDTText(raw) {
  return /^\s*\[/.test(String(raw ?? ""));
}

function readLabels(raw) {
  const text = String(raw ?? "").trim();
  const cleaned = text.replace(/^\[|\]$/g, "").replace(/[−–]/g, "-");
  if (!cleaned.trim()) return { incomplete: true };
  const parts = cleaned.split(/[\s,]+/).filter(Boolean);
  const labels = [];
  for (const part of parts) {
    if (!/^[+-]?\d+$/.test(part))
      return { error: "Use a list of even crossing labels" };
    const n = Number(part);
    if (n === 0 || Math.abs(n) % 2 !== 0)
      return { error: "DT labels are nonzero even numbers" };
    labels.push(n);
  }
  return { labels };
}

/**
 * @param {string} raw
 * @returns {{state:string, tokens:Array, error:string|null, hint:string|null,
 *   text?:string}} tokens are validated Gauss components.
 */
export function parseDT(raw) {
  const read = readLabels(raw);
  if (read.incomplete) return incomplete("Keep typing DT labels…");
  if (read.error) return invalid(read.error);
  const labels = read.labels;
  const n = labels.length;
  const wanted = new Set(Array.from({ length: n }, (_, i) => 2 * (i + 1)));
  const seen = labels.map((d) => Math.abs(d));
  if (new Set(seen).size !== n || seen.some((v) => !wanted.has(v)))
    return invalid(`DT labels must be the even numbers 2..${2 * n}, each once`);

  // Odd-position visit i has crossing |d[i]| and sign + when d[i] > 0
  // (its partner's even label was not negated, so the even visit was under).
  const byEven = new Map(labels.map((d, i) => [Math.abs(d), i]));
  const visits = [];
  for (let i = 0; i < n; i++) {
    const d = labels[i];
    visits.push({ cross: Math.abs(d), sign: d > 0 ? 1 : -1 });
    const j = byEven.get(2 * (i + 1));
    if (j === undefined) return invalid("DT labels are not a permutation");
    visits.push({ cross: Math.abs(labels[j]), sign: labels[j] > 0 ? -1 : 1 });
  }
  const text = `{${visits
    .map((v) => `${v.sign > 0 ? "" : "-"}${v.cross}`)
    .join(", ")}}`;
  const parsed = parseGauss(text, { maxCrossings: TABLE_MAX_CROSSINGS });
  if (parsed.state !== "ok")
    return invalid(parsed.error ?? "This DT code is not realizable");
  return {
    state: "ok",
    tokens: parsed.tokens,
    error: null,
    hint: null,
    text,
  };
}
