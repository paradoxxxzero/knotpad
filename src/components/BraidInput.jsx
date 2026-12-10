import { EXAMPLES } from '../core/notation.js'

export default function BraidInput({ text, parse, knot, source, onChange }) {
  const status =
    parse.state === 'invalid'
      ? parse.error
      : parse.state === 'incomplete'
        ? parse.hint
        : `${knot.strands} ${knot.strands === 1 ? 'strand' : 'strands'} · ${knot.crossingsCount} ${knot.crossingsCount === 1 ? 'crossing' : 'crossings'}`

  return (
    <div className={`formula ${parse.state === 'invalid' ? 'invalid' : ''}`}>
      <label className="braid-label" htmlFor="braid-input">β =</label>
      <div className="braid-field">
        <input
          id="braid-input"
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder="1 -2 1 -2"
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          aria-invalid={parse.state === 'invalid'}
        />
        <div className={`braid-status ${parse.state}`}>{status}</div>
      </div>
      <div className="braid-examples">
        {EXAMPLES.map((ex) => (
          <button key={ex.braid} type="button" onClick={() => onChange(ex.braid)} title={ex.label}>
            {ex.braid}
          </button>
        ))}
        {source === 'draw' ? <span className="source-tag">custom diagram</span> : null}
      </div>
    </div>
  )
}
