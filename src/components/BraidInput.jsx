export default function BraidInput({
  text,
  parse,
  knot,
  source,
  wordStale,
  onChange,
}) {
  const status =
    parse.state === "invalid"
      ? parse.error
      : parse.state === "incomplete"
        ? parse.hint
        : `${knot.strands} ${knot.strands === 1 ? "strand" : "strands"} · ${knot.crossingsCount} ${knot.crossingsCount === 1 ? "crossing" : "crossings"}`;

  return (
    <div className={`formula ${parse.state === "invalid" ? "invalid" : ""}`}>
      <label className="braid-label" htmlFor="braid-input">
        β =
      </label>
      <div className="braid-main">
        <div className="braid-field">
          <input
            id="braid-input"
            value={text}
            onChange={(e) => onChange(e.target.value)}
            placeholder="1 -2 1 -2"
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            aria-invalid={parse.state === "invalid"}
          />
        </div>
        <div className={`braid-status ${parse.state}`}>{status}</div>
        {source === "draw" ? (
          <span className="source-tag">custom diagram</span>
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
