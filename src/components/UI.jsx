import { useEffect } from 'react'
import BraidInput from './BraidInput.jsx'
import DiagramPanel from './DiagramPanel.jsx'
import NumberControl from './Number.jsx'
import Presets from './Presets.jsx'
import { presets } from '../core/library.js'
import {
  diagramIcon,
  eyeIcon,
  playIcon,
  presetsIcon,
  resetIcon,
  stopIcon,
} from './icons.jsx'

const DENSITIES = ['simple', 'advanced', 'full', 'empty']
const COLORS = [
  [0.35, 0.72, 1.0],
  [0.75, 0.45, 1.0],
  [0.35, 0.95, 0.7],
  [1.0, 0.62, 0.35],
]

export default function UI({
  braidText,
  parse,
  knot,
  source,
  options,
  setOption,
  onBraidChange,
  onPreset,
  onDraw,
  onFlip,
  cameraRef,
}) {
  const { density, readable, spin, showDiagram, expanded, mode, height, radius, color, showPresets } = options
  const detailed = density === 'advanced' || density === 'full'
  const visible = density !== 'empty'

  const cycleDensity = () =>
    setOption('density', DENSITIES[(DENSITIES.indexOf(density) + 1) % DENSITIES.length])

  const resetCamera = () => {
    const cam = cameraRef.current
    if (!cam) return
    cam.yaw = 1.0
    cam.pitch = 0.25
    cam.distance = 7.5
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.tagName === 'INPUT') return
      if (e.key === 'Escape') setOption('showPresets', false)
      if (e.ctrlKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault()
        const index = presets.findIndex((p) => p.name === knot.name)
        const next = Math.min(
          presets.length - 1,
          Math.max(0, (index < 0 ? 0 : index) + (e.key === 'ArrowRight' ? 1 : -1))
        )
        onPreset(presets[next])
      }
      if (e.key === 'h') cycleDensity()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [knot.name, onPreset, setOption, density])

  return (
    <>
      <Presets
        open={showPresets}
        current={knot.name}
        onPreset={onPreset}
        onClose={() => setOption('showPresets', false)}
      />
      <main className={`ui ${readable ? 'readable' : ''}`}>
        <div className="ui-row ui-row-top">
          <aside className="controls">
            <div className="subcontrols">
              <button type="button" className="button" onClick={cycleDensity} title="UI density (H)">
                {eyeIcon}
              </button>
              {visible ? (
                <button
                  type="button"
                  className="button"
                  onClick={() => setOption('spin', !spin)}
                  title={spin ? 'Stop rotation' : 'Auto-rotate'}
                >
                  {spin ? stopIcon : playIcon}
                </button>
              ) : null}
              {visible ? (
                <button type="button" className="button" onClick={resetCamera} title="Reset camera">
                  {resetIcon}
                </button>
              ) : null}
              {visible ? (
                <button
                  type="button"
                  className={`button ${showDiagram ? 'active' : ''}`}
                  onClick={() => setOption('showDiagram', !showDiagram)}
                  title="Toggle diagram panel"
                >
                  {diagramIcon}
                </button>
              ) : null}
              {detailed ? (
                <button
                  type="button"
                  className={`button ${readable ? 'active' : ''}`}
                  onClick={() => setOption('readable', !readable)}
                  title="Readable controls"
                >
                  A
                </button>
              ) : null}
            </div>
          </aside>
          {visible ? (
            <BraidInput text={braidText} parse={parse} knot={knot} source={source} onChange={onBraidChange} />
          ) : null}
        </div>

        {detailed ? (
          <div className="ui-row ui-row-middle">
            <aside className="view">
              <span className="cluster-label">VIEW</span>
              <div className="swatches">
                {COLORS.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`swatch ${color.join(',') === c.join(',') ? 'active' : ''}`}
                    style={{ background: `rgb(${c.map((v) => Math.round(v * 255)).join(',')})` }}
                    onClick={() => setOption('color', c)}
                    title="Tube color"
                  />
                ))}
              </div>
            </aside>
            <aside className="params">
              <span className="cluster-label">GEOMETRY</span>
              <NumberControl label="Lift" value={height} step={0.05} min={0} max={1.5} onChange={(v) => setOption('height', v)} />
              <NumberControl label="Tube" value={radius} step={0.01} min={0.02} max={0.3} onChange={(v) => setOption('radius', v)} />
            </aside>
          </div>
        ) : null}

        <div className="ui-row ui-row-bottom">
          {visible ? (
            <button
              type="button"
              className="preset-button button"
              onClick={() => setOption('showPresets', true)}
              title="Knot library"
            >
              {presetsIcon}
            </button>
          ) : null}
          {visible ? (
            <div className="status">
              {knot.name} · {knot.strands} {knot.strands === 1 ? 'strand' : 'strands'} · {knot.crossingsCount}{' '}
              {knot.crossingsCount === 1 ? 'crossing' : 'crossings'}
              <span className="status-hint">drag to rotate · scroll to zoom · click crossings to flip</span>
            </div>
          ) : null}
        </div>
      </main>

      {showDiagram && visible ? (
        <DiagramPanel
          diagram={knot}
          mode={mode}
          expanded={expanded}
          onMode={(m) => setOption('mode', m)}
          onExpand={() => setOption('expanded', !expanded)}
          onHide={() => setOption('showDiagram', false)}
          onDraw={onDraw}
          onFlip={onFlip}
        />
      ) : null}
    </>
  )
}
