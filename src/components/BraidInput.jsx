import { infoIcon } from "./icons.jsx";

export default function BraidInput({
  text,
  parse,
  knot,
  source,
  wordStale,
  inputMode,
  onChange,
  onToggleNotation,
  onToBraid,
  onToGauss,
  braidNote,
  onShowProps,
}) {
  // The notation toggle decides how the text is read; the label is the
  // control that switches it.
  const gauss = inputMode === "gauss";
  const pd = inputMode === "pd";
  const planar = gauss || pd;
  const status =
    parse.state === "invalid"
      ? parse.error
      : parse.state === "incomplete"
        ? parse.hint
        : planar && source !== inputMode
          ? "could not reconstruct this code in the plane"
          : planar
            ? `${knot.components.length} ${knot.components.length === 1 ? "component" : "components"} · ${knot.crossingsCount} ${knot.crossingsCount === 1 ? "crossing" : "crossings"}`
            : `${knot.strands} ${knot.strands === 1 ? "strand" : "strands"} · ${knot.crossingsCount} ${knot.crossingsCount === 1 ? "crossing" : "crossings"}`;

  return (
    <div className={`formula ${parse.state === "invalid" ? "invalid" : ""}`}>
      <button
        type="button"
        className="braid-label"
        onClick={onToggleNotation}
        title={
          gauss
            ? "Switch to braid word"
            : pd
              ? "Switch to Gauss code"
              : "Switch to PD code"
        }
      >
        {gauss ? "G =" : pd ? "PD =" : "β ="}
      </button>
      {planar ? (
        <button
          type="button"
          className="braid-label derive"
          disabled={parse.state !== "ok"}
          onClick={onToBraid}
          title="Derive a braid word; accepted only when its closure matches this diagram's determinant and quandle colorings"
        >
          →β
        </button>
      ) : (
        <button
          type="button"
          className="braid-label derive"
          disabled={parse.state !== "ok"}
          onClick={onToGauss}
          title="Derive an oriented Gauss code from this braid closure; accepted only when invariant checks pass"
        >
          →G
        </button>
      )}
      <div className="braid-main">
        <div className="braid-field">
          <input
            id="braid-input"
            value={text}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              gauss
                ? "-1, 3, -2, 1, -3, 2"
                : pd
                  ? "X[1, 4, 2, 5] X[3, 5, 4, 6] X[5, 2, 6, 3]"
                  : "1 -2 1 -2"
            }
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            aria-invalid={parse.state === "invalid"}
          />
        </div>
        <div className="braid-mode">
          {gauss ? "Gauss code" : pd ? "PD code" : "braid word"}
        </div>
        <div className="braid-status-info">
          <div className={`braid-status ${braidNote ? "ok" : parse.state}`}>
            {braidNote || status}
          </div>
          <button
            type="button"
            className="preset-button button small-button"
            onClick={() => onShowProps()}
            title="Knot properties"
          >
            {infoIcon}
          </button>
        </div>
        {source === "draw" ? (
          <span className="source-tag">custom diagram</span>
        ) : source === "gauss" || source === "pd" ? (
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
