import { useEffect, useState } from "react";

// The input keeps its own raw text (as fracture's Number does), so every
// keystroke is accepted: "-" or a half-typed number never snaps back
// mid-edit. The parsed value commits only when it is a number within
// range; otherwise the field takes its invalid outline and the last
// committed value stands. An external change to `value` (+/- buttons,
// ambiance presets, shared links) rewrites the text, unless the text
// already means the same number.
export default function NumberControl({
  label,
  value,
  onChange,
  step = 0.1,
  min = -Infinity,
  max = Infinity,
  format,
}) {
  const display = (v) =>
    format ? format(v) : String(Math.round(v * 1000) / 1000);
  const [raw, setRaw] = useState(() => display(value));
  const [valid, setValid] = useState(true);

  useEffect(() => {
    if (parseFloat(raw) !== value) {
      setRaw(display(value));
      setValid(true);
    }
    // The raw text and display are only read when value changes, which is
    // the one event that may legitimately overwrite an edit in progress.
  }, [value]);

  const clamp = (v) => Math.max(min, Math.min(max, v));
  // Snap +/- results to the step's decimal precision so repeated clicks
  // don't accumulate float dust (0.7000000000000002) in state and links.
  const decimals = (String(step).split(".")[1] || "").length;
  const power = 10 ** decimals;
  const bump = (dir) => {
    const next = clamp(Math.round((value + dir * step) * power) / power);
    setRaw(display(next));
    setValid(true);
    onChange(next);
  };

  const handle = (e) => {
    const text = e.target.value;
    setRaw(text);
    const parsed = parseFloat(text);
    if (
      text !== "" &&
      !Number.isNaN(parsed) &&
      parsed >= min &&
      parsed <= max
    ) {
      setValid(true);
      onChange(parsed);
    } else {
      setValid(false);
    }
  };

  return (
    <label className={`number${valid ? "" : " invalid"}`}>
      <span className="number-label">{label}</span>
      <span className="number-control">
        <button
          className="plusminus minus"
          onClick={() => bump(-1)}
          type="button"
        >
          −
        </button>
        <input
          type="text"
          value={raw}
          onChange={handle}
          aria-invalid={!valid}
          spellCheck={false}
        />
        <button
          className="plusminus plus"
          onClick={() => bump(1)}
          type="button"
        >
          +
        </button>
      </span>
    </label>
  );
}
