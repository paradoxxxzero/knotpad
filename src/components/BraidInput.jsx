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
  const MODE_INFO = {
    gauss: {
      label: "G =",
      mode: "Gauss code",
      placeholder: "-1, 3, -2, 1, -3, 2",
      next: "Switch to braid word",
    },
    braid: {
      label: "β =",
      mode: "braid word",
      placeholder: "1 -2 1 -2",
      next: "Switch to PD code",
    },
    pd: {
      label: "PD =",
      mode: "PD code",
      placeholder: "X[1, 4, 2, 5] X[3, 5, 4, 6]",
      next: "Switch to DT code",
    },
    dt: {
      label: "DT =",
      mode: "DT code",
      placeholder: "[4, 6, 2]",
      next: "Switch to Conway notation",
    },
    conway: {
      label: "C =",
      mode: "Conway",
      placeholder: "[3, 2]",
      next: "Switch to Gauss code",
    },
  };
  const info = MODE_INFO[inputMode] ?? MODE_INFO.gauss;
  const planar =
    inputMode === "gauss" || inputMode === "pd" || inputMode === "dt";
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
        title={info.next}
      >
        {info.label}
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
            placeholder={info.placeholder}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            aria-invalid={parse.state === "invalid"}
          />
        </div>
        <div className="braid-mode">{info.mode}</div>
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
        ) : source === "gauss" || source === "pd" || source === "dt" ? (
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
