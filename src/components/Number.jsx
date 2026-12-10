export default function NumberControl({
  label,
  value,
  onChange,
  step = 0.1,
  min = -Infinity,
  max = Infinity,
  format,
}) {
  const clamp = (v) => Math.max(min, Math.min(max, v));
  const change = (v) => {
    if (!Number.isNaN(v)) onChange(clamp(v));
  };
  // Snap +/- results to the step's decimal precision so repeated clicks
  // don't accumulate float dust (0.7000000000000002) in state and links.
  const decimals = (String(step).split(".")[1] || "").length;
  const power = 10 ** decimals;
  const bump = (dir) =>
    change(Math.round((value + dir * step) * power) / power);
  return (
    <label className="number">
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
          value={
            format ? format(value) : String(Math.round(value * 1000) / 1000)
          }
          onChange={(e) => change(parseFloat(e.target.value))}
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
