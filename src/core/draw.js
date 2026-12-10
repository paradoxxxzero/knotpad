import { arcLengths, catmullRomClosed, findSelfIntersections, smoothClosed, sub2 } from './geometry.js'

export function tangentAt(points, arcs, arc) {
  const total = arcs.at(-1)
  const target = ((arc % total) + total) % total
  let seg = 0
  while (seg < points.length - 1 && arcs[seg + 1] < target) seg++
  const a = points[seg]
  const b = points[(seg + 1) % points.length]
  const span = arcs[seg + 1] - arcs[seg] || 1
  const t = (target - arcs[seg]) / span
  const point = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const dir = sub2(b, a)
  const len = Math.hypot(dir[0], dir[1]) || 1
  return { point, dir: [dir[0] / len, dir[1] / len] }
}

/**
 * The curve the 2D panel actually renders from a raw stroke: Catmull-Rom
 * refinement plus one light Laplacian pass. Crossings are detected on this
 * curve, so gap positions and 3D lifts always refer to the visible line.
 */
export const DRAW_SUB = 4
export const displayCurve = (points) =>
  smoothClosed(catmullRomClosed(points, DRAW_SUB), 0.12, 1)

/** Build a diagram from a hand-drawn closed polyline. */
export function diagramFromDrawing(points, previous = null) {
  const display = displayCurve(points)
  const arcs = arcLengths(display, true)
  const hits = findSelfIntersections(display, true).filter((hit) => {
    // Ignore near-adjacent segments: Catmull-Rom overshoot on sharp corners
    // can create tiny loops that are not real crossings.
    const sep = Math.abs(hit.i - hit.j)
    return Math.min(sep, display.length - sep) >= 4
  })
  const oldCrossings = previous?.crossings ?? []
  const oldTangents = oldCrossings.map((c) => {
    const comp = previous.components[c.over.comp]
    const compCurve = comp.display ?? comp.points
    const compArcs = arcLengths(compCurve, true)
    return { x: c.x, y: c.y, dir: tangentAt(compCurve, compArcs, c.over.arc).dir }
  })

  const crossings = hits.map((hit, index) => {
    const arcAtI = arcs[hit.i] + hit.t * (arcs[hit.i + 1] - arcs[hit.i])
    const arcAtJ = arcs[hit.j] + hit.u * (arcs[hit.j + 1] - arcs[hit.j])
    const dirI = sub2(display[(hit.i + 1) % display.length], display[hit.i])
    const dirJ = sub2(display[(hit.j + 1) % display.length], display[hit.j])
    const norm = (v) => {
      const l = Math.hypot(v[0], v[1]) || 1
      return [v[0] / l, v[1] / l]
    }
    const ni = norm(dirI)
    const nj = norm(dirJ)

    let overIsI = index % 2 === 0
    if (oldTangents.length) {
      let best = -1
      let bestDist = Infinity
      oldTangents.forEach((old, k) => {
        const d = Math.hypot(old.x - hit.x, old.y - hit.y)
        if (d < bestDist) {
          bestDist = d
          best = k
        }
      })
      if (best >= 0 && bestDist < 0.6) {
        const old = oldTangents[best]
        const alignI = Math.abs(old.dir[0] * ni[0] + old.dir[1] * ni[1])
        const alignJ = Math.abs(old.dir[0] * nj[0] + old.dir[1] * nj[1])
        overIsI = alignI >= alignJ
      }
    }

    // Each endpoint keeps its own branch's arc and index — the two must
    // never be taken from different branches.
    const iEnd = { comp: 0, arc: arcAtI, pointIndex: hit.i }
    const jEnd = { comp: 0, arc: arcAtJ, pointIndex: hit.j }
    const over = overIsI ? iEnd : jEnd
    const under = overIsI ? jEnd : iEnd
    return {
      x: hit.x,
      y: hit.y,
      sign: 1,
      over,
      under,
    }
  })

  return {
    name: 'Drawing',
    source: 'draw',
    braid: '',
    strands: 1,
    crossingsCount: crossings.length,
    components: [{ points: points.map((p) => [...p]), display }],
    crossings,
  }
}
