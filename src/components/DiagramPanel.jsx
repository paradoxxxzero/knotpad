import { useEffect, useRef, useState } from 'react'
import { arcLengths } from '../core/geometry.js'
import { diagramFromDrawing, tangentAt } from '../core/draw.js'
import { closeIcon, expandIcon, drawIcon } from './icons.jsx'

function fitViewBox(diagram) {
  const points = diagram?.components?.flatMap((c) => c.points) ?? []
  if (!points.length) return [-2, -2, 4, 4]
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  const pad = Math.max(0.6, (maxX - minX) * 0.08)
  return [minX - pad, minY - pad, maxX - minX + pad * 2, maxY - minY + pad * 2]
}

const pathFor = (points) =>
  points.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ') + ' Z'

export default function DiagramPanel({
  diagram,
  mode,
  expanded,
  onMode,
  onExpand,
  onHide,
  onDraw,
  onFlip,
}) {
  const svgRef = useRef(null)
  const [drawing, setDrawing] = useState(null)
  const drawingRef = useRef(null)
  const [editPoints, setEditPoints] = useState(null)
  const editRef = useRef(null)
  const dragIndex = useRef(null)

  useEffect(() => {
    const points = diagram.components[0]?.points?.map((p) => [...p]) ?? null
    setEditPoints(points)
    editRef.current = points
  }, [diagram, mode])

  const viewBox = fitViewBox(diagram)
  const stroke = Math.max(viewBox[2], viewBox[3]) * 0.016
  const gap = stroke * 3.4

  const toSvg = (e) => {
    const svg = svgRef.current
    if (!svg) return [0, 0]
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const ctm = svg.getScreenCTM()
    if (!ctm) return [0, 0]
    const local = pt.matrixTransform(ctm.inverse())
    return [local.x, local.y]
  }

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    const p = toSvg(e)
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* synthetic events */ }
    if (mode === 'draw') {
      drawingRef.current = [p]
      setDrawing([p])
      return
    }
    if (mode === 'edit' && editPoints) {
      let best = -1
      let bestD = stroke * 5
      editPoints.forEach((pt, i) => {
        const d = Math.hypot(pt[0] - p[0], pt[1] - p[1])
        if (d < bestD) {
          bestD = d
          best = i
        }
      })
      dragIndex.current = best
    }
  }

  const onPointerMove = (e) => {
    const p = toSvg(e)
    if (mode === 'draw' && drawingRef.current) {
      const current = drawingRef.current
      const last = current.at(-1)
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) > stroke * 1.2) {
        const next = [...current, p]
        drawingRef.current = next
        setDrawing(next)
      }
    } else if (mode === 'edit' && dragIndex.current >= 0 && editRef.current) {
      const next = editRef.current.map((pt, i) => (i === dragIndex.current ? p : pt))
      editRef.current = next
      setEditPoints(next)
    }
  }

  const onPointerUp = (e) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch { /* synthetic events */ }
    if (mode === 'draw' && drawingRef.current) {
      const drawn = drawingRef.current
      if (drawn.length >= 6) onDraw(diagramFromDrawing(drawn, diagram.source === 'draw' ? diagram : null))
      drawingRef.current = null
      setDrawing(null)
    } else if (mode === 'edit' && dragIndex.current >= 0 && editRef.current) {
      onDraw(diagramFromDrawing(editRef.current, diagram))
      dragIndex.current = null
    }
  }

  const arcsByComp = diagram.components.map((c) => arcLengths(c.points, true))
  const crossingSegments = diagram.crossings.map((c) => {
    const overComp = diagram.components[c.over.comp] ?? diagram.components[0]
    const underComp = diagram.components[c.under.comp] ?? diagram.components[0]
    const overDir = tangentAt(overComp.points, arcsByComp[c.over.comp] ?? [], c.over.arc).dir
    const underDir = tangentAt(underComp.points, arcsByComp[c.under.comp] ?? [], c.under.arc).dir
    return { c, overDir, underDir }
  })

  return (
    <section className={`diagram-panel ${expanded ? 'expanded' : ''} mode-${mode}`}>
      <header className="diagram-header">
        <span className="diagram-title">{diagram.name}</span>
        <span className="diagram-spacer" />
        {['view', 'draw', 'edit'].map((m) => (
          <button
            key={m}
            type="button"
            className={`button small ${mode === m ? 'active' : ''}`}
            onClick={() => onMode(m)}
            title={m === 'view' ? 'View crossings' : m === 'draw' ? 'Draw a new knot' : 'Drag points to edit'}
          >
            {m === 'view' ? '◉' : m === 'draw' ? drawIcon : '✥'}
          </button>
        ))}
        <button type="button" className="button small" onClick={onExpand} title="Expand / shrink">
          {expandIcon}
        </button>
        <button type="button" className="button small" onClick={onHide} title="Hide diagram">
          {closeIcon}
        </button>
      </header>
      {mode !== 'view' ? (
        <div className="diagram-hint">
          {mode === 'draw'
            ? 'Drag to trace a closed curve — release to lift it into 3D.'
            : 'Drag a point, then release to rebuild crossings.'}
        </div>
      ) : null}
      <svg
        ref={svgRef}
        className="diagram-svg"
        viewBox={viewBox.join(' ')}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <rect x={viewBox[0]} y={viewBox[1]} width={viewBox[2]} height={viewBox[3]} fill="transparent" />
        {diagram.components.map((comp, i) => (
          <path
            key={i}
            d={pathFor(comp.points)}
            fill="none"
            stroke="rgba(255,255,255,0.92)"
            strokeWidth={stroke}
            strokeLinejoin="round"
            strokeLinecap="round"
            pointerEvents="none"
          />
        ))}
        {crossingSegments.map(({ c, underDir }, i) => (
          <line
            key={`gap-${i}`}
            x1={c.x - underDir[0] * gap}
            y1={c.y - underDir[1] * gap}
            x2={c.x + underDir[0] * gap}
            y2={c.y + underDir[1] * gap}
            stroke="#05060a"
            strokeWidth={stroke * 2.4}
            strokeLinecap="butt"
            pointerEvents="none"
          />
        ))}
        {crossingSegments.map(({ c, overDir }, i) => (
          <line
            key={`over-${i}`}
            x1={c.x - overDir[0] * gap}
            y1={c.y - overDir[1] * gap}
            x2={c.x + overDir[0] * gap}
            y2={c.y + overDir[1] * gap}
            stroke="rgba(255,255,255,1)"
            strokeWidth={stroke}
            strokeLinecap="round"
            pointerEvents="none"
          />
        ))}
        {mode === 'view'
          ? diagram.crossings.map((c, i) => (
              <circle
                key={`hit-${i}`}
                cx={c.x}
                cy={c.y}
                r={stroke * 3.2}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onClick={() => onFlip(i)}
              >
                <title>Click to flip over / under</title>
              </circle>
            ))
          : null}
        {mode === 'edit' && editPoints ? (
          editPoints.map((p, i) => (
            <circle key={`pt-${i}`} cx={p[0]} cy={p[1]} r={stroke * 1.6} fill="rgba(80,180,255,0.7)" pointerEvents="none" />
          ))
        ) : null}
        {drawing ? (
          <polyline
            points={drawing.map((p) => p.join(',')).join(' ')}
            fill="none"
            stroke="rgba(80,200,255,0.9)"
            strokeWidth={stroke}
            pointerEvents="none"
          />
        ) : null}
      </svg>
    </section>
  )
}
