import { isGaussText } from "../core/gauss.js";

export default function BraidInput({
  text,
  parse,
  knot,
  source,
  wordStale,
  onChange,
}) {
  // The square brackets decide what the input is; the label follows the
  // text so it switches as soon as the first bracket is typed.
  const gauss = isGaussText(text);
  const status =
    parse.state === "invalid"
      ? parse.error
      : parse.state === "incomplete"
        ? parse.hint
        : gauss && source !== "gauss"
          ? "could not reconstruct this code in the plane"
          : gauss
            ? `${knot.components.length} ${knot.components.length === 1 ? "component" : "components"} · ${knot.crossingsCount} ${knot.crossingsCount === 1 ? "crossing" : "crossings"}`
            : `${knot.strands} ${knot.strands === 1 ? "strand" : "strands"} · ${knot.crossingsCount} ${knot.crossingsCount === 1 ? "crossing" : "crossings"}`;

  return (
    <div className={`formula ${parse.state === "invalid" ? "invalid" : ""}`}>
      <label className="braid-label" htmlFor="braid-input">
        {gauss ? "G =" : "β ="}
      </label>
      <div className="braid-main">
        <div className="braid-field">
          <input
            id="braid-input"
            value={text}
            onChange={(e) => onChange(e.target.value)}
            placeholder={gauss ? "[-1, 3, -2, 1, -3, 2]" : "1 -2 1 -2"}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            aria-invalid={parse.state === "invalid"}
          />
        </div>
        <div className={`braid-status ${parse.state}`}>{status}</div>
        {source === "draw" ? (
          <span className="source-tag">custom diagram</span>
        ) : source === "gauss" ? (
          <span
            className="source-tag"
            title="Reconstructed from the Gauss code. The code fixes the diagram up to its mirror image, so the handedness shown is a convention."
          >
            reconstructed
          </span>
        ) : wordStale ? (
          <span
            className="source-tag stale"
            title="A flipped crossing cannot be written as a braid word — the diagram no longer matches β. Retype the word to restore it."
          >
            crossings flipped
          </span>
        ) : null}
      </div>
    </div>
  );
}
