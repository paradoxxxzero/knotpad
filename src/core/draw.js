import { arcLengths, findSelfIntersections, sub2 } from './geometry.js'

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

/** Resample a polyline to roughly uniform spacing for better intersection detection. */
function resampleForIntersection(points, spacing = 0.05) {
  if (points.length < 3) return points
  const arcs = arcLengths(points, true)
  const total = arcs.at(-1)
  const count = Math.max(points.length, Math.round(total / spacing))
  const out = []
  for (let k = 0; k < count; k++) {
    const target = (k / count) * total
    let seg = 0
    while (seg < points.length - 1 && arcs[seg + 1] < target) seg++
    const a = points[seg]
    const b = points[(seg + 1) % points.length]
    const span = arcs[seg + 1] - arcs[seg] || 1
    const t = (target - arcs[seg]) / span
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
  }
  return out
}

/** Build a diagram from a hand-drawn closed polyline. */
export function diagramFromDrawing(points, previous = null) {
  // Resample for better intersection detection
  const densePoints = resampleForIntersection(points, 0.04)
  const arcs = arcLengths(densePoints, true)
  const hits = findSelfIntersections(densePoints, true)
  const oldCrossings = previous?.crossings ?? []
  const oldTangents = oldCrossings.map((c) => {
    const comp = previous.components[c.over.comp]
    const compArcs = arcLengths(comp.points, true)
    return { x: c.x, y: c.y, dir: tangentAt(comp.points, compArcs, c.over.arc).dir }
  })

  const crossings = hits.map((hit, index) => {
    const arcAtI = arcs[hit.i] + hit.t * (arcs[hit.i + 1] - arcs[hit.i])
    const arcAtJ = arcs[hit.j] + hit.u * (arcs[hit.j + 1] - arcs[hit.j])
    const dirI = sub2(densePoints[(hit.i + 1) % densePoints.length], densePoints[hit.i])
    const dirJ = sub2(densePoints[(hit.j + 1) % densePoints.length], densePoints[hit.j])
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

    const overArc = overIsI ? arcAtI : arcAtJ
    const underArc = overIsI ? arcAtJ : arcAtI
    return {
      x: hit.x,
      y: hit.y,
      sign: 1,
      over: { comp: 0, arc: overArc, pointIndex: hit.i },
      under: { comp: 0, arc: underArc, pointIndex: hit.j },
    }
  })

  return {
    name: 'Drawing',
    source: 'draw',
    braid: '',
    strands: 1,
    crossingsCount: crossings.length,
    components: [{ points: points.map((p) => [...p]) }],
    crossings,
  }
}
