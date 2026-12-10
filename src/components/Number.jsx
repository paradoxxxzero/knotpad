export default function NumberControl({
  label,
  value,
  onChange,
  step = 0.1,
  min = -Infinity,
  max = Infinity,
  format,
}) {
  const clamp = (v) => Math.max(min, Math.min(max, v))
  const change = (v) => {
    if (!Number.isNaN(v)) onChange(clamp(v))
  }
  return (
    <label className="number">
      <span className="number-label">{label}</span>
      <span className="number-control">
        <button className="plusminus minus" onClick={() => change(value - step)} type="button">−</button>
        <input
          type="text"
          value={format ? format(value) : String(Math.round(value * 1000) / 1000)}
          onChange={(e) => change(parseFloat(e.target.value))}
          spellCheck={false}
        />
        <button className="plusminus plus" onClick={() => change(value + step)} type="button">+</button>
      </span>
    </label>
  )
}
