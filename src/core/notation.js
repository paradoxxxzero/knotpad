// Braid word parser.
//
// Accepted forms (whitespace optional around sigma symbols):
//   "1 -2 1 -2"       minus prefix for inverse
//   "1 2' 1 2'"       apostrophe suffix for inverse
//   "σ1 σ2⁻¹ σ₁"      unicode sigma, subscripts and superscripts
//   "σ1^-1 σ1^{-1}"   explicit exponent
//
// Returns one of three states so the UI can distinguish "still typing"
// from "definitely wrong".

const SUBSCRIPTS = {
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  "₄": "4",
  "₅": "5",
  "₆": "6",
  "₇": "7",
  "₈": "8",
  "₉": "9",
};
const SUPERSCRIPTS = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
  "⁺": "+",
};

const normalize = (c) => SUBSCRIPTS[c] ?? SUPERSCRIPTS[c] ?? c;
const isDigit = (c) => c >= "0" && c <= "9";

const incomplete = (hint = "Keep typing…") => ({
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
const ok = (tokens) => ({ state: "ok", tokens, error: null, hint: null });

/**
 * @param {string} raw
 */
export function parseBraid(raw) {
  const input = Array.from(raw ?? "", normalize).join("");
  const tokens = [];
  let i = 0;
  const n = input.length;

  const skipSpace = () => {
    while (i < n && /\s/.test(input[i])) i++;
  };

  const readDigits = () => {
    const start = i;
    while (i < n && isDigit(input[i])) i++;
    return i > start ? input.slice(start, i) : null;
  };

  // Reads an optional exponent after an index. Returns [sign, status].
  // status: 'none' | 'done' | 'incomplete' | 'invalid' | 'exponent'
  const readExponent = (sigmaForm) => {
    if (i >= n) return [1, "none"];
    if (input[i] === "'") {
      i++;
      return [-1, "done"];
    }
    if (input[i] !== "^" && input[i] !== "-") {
      return [1, "none"];
    }
    // In "1 -2" the minus starts the next token; in "σ1⁻¹" it is the exponent.
    if (!sigmaForm && input[i] === "-" && i + 1 < n && isDigit(input[i + 1])) {
      return [1, "none"];
    }
    const opener = input[i];
    i++; // consume ^ or -
    if (i < n && input[i] === "{") i++;
    // "σ2⁻¹" normalizes to "σ2-1": in sigma form the bare minus is the
    // inverse sign itself, not an exponent opener waiting for one.
    let sign = opener === "-" && sigmaForm ? -1 : 1;
    if (i < n && (input[i] === "-" || input[i] === "+")) {
      sign = input[i] === "-" ? -1 : 1;
      i++;
    }
    if (i >= n) return [sign, "incomplete"];
    const digits = readDigits();
    if (digits === null) return [sign, "invalid"];
    if (i < n && input[i] === "}") i++;
    // A token is one generator with a sign, so only ±1 exponents mean
    // anything: σ1² would have to repeat the generator. Reject it rather
    // than silently misread it (as the inverse, or the generator itself).
    if (Number(digits) !== 1) return [sign, "exponent"];
    return [sign, "done"];
  };

  while (true) {
    skipSpace();
    if (i >= n) break;

    const c = input[i];

    if (c === "σ" || c === "Σ") {
      i++;
      skipSpace();
      const digits = readDigits();
      if (digits === null) {
        if (i >= n) return incomplete("Need a generator index after σ");
        return invalid(`Unexpected “${input[i]}” after σ`);
      }
      const [sign, status] = readExponent(true);
      if (status === "incomplete")
        return incomplete("Need the exponent after ^");
      if (status === "invalid") return invalid("Invalid exponent");
      if (status === "exponent")
        return invalid(
          "Only exponents ±1 — repeat the generator for higher powers",
        );
      const index = Number(digits);
      if (index < 1) return invalid("Generator indices start at 1");
      tokens.push({ index, sign });
      continue;
    }

    if (isDigit(c) || c === "-" || c === "+") {
      let sign = 1;
      if (c === "-" || c === "+") {
        sign = c === "-" ? -1 : 1;
        i++;
        if (i >= n) return incomplete("Need a generator index");
        if (!isDigit(input[i]))
          return invalid(`Unexpected “${input[i]}” after ${c}`);
      }
      const digits = readDigits();
      if (digits === null) return invalid("Expected a generator index");
      const [expSign, status] = readExponent();
      if (status === "incomplete")
        return incomplete("Need the exponent after ^");
      if (status === "invalid") return invalid("Invalid exponent");
      if (status === "exponent")
        return invalid(
          "Only exponents ±1 — repeat the generator for higher powers",
        );
      const index = Number(digits);
      if (index < 1) return invalid("Generator indices start at 1");
      tokens.push({ index, sign: sign * expSign });
      continue;
    }

    return invalid(`Unknown symbol “${c}” — use e.g. “1 -2 1 -2”`);
  }

  // The empty word is the trivial braid — its closure is a plain circle —
  // so it parses as a complete word rather than "still typing".
  return ok(tokens);
}

export function tokensToText(tokens) {
  return tokens
    .map((t) => (t.sign > 0 ? `${t.index}` : `-${t.index}`))
    .join(" ");
}
