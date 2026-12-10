import { arcLengths } from './geometry.js'
import { tokensToText } from './notation.js'

const TAU = Math.PI * 2

/**
 * Build a diagram from braid generator tokens.
 *
 * The braid is drawn on an annulus: the braid direction runs around the ring
 * and strand slots become concentric radii. Closing the braid is then just
 * joining the end of the circle back to its start — no long detours through
 * the plane, and the result reads like a classic knot picture.
 */
export function braidToDiagram(tokens, name = 'Braid') {
  const n = tokens.length ? Math.max(...tokens.map((t) => t.index)) + 1 : 1
  const m = tokens.length
  const radius = 1.5
  const radialScale = 0.26
  const radiusOfSlot = (slot) => radius + ((n - 1) / 2 - slot) * radialScale
  const angleOfGenerator = (k) => (TAU * (k + 1)) / (m + 1)
  const halfWindow = m ? Math.min(0.22, (TAU / (m + 1)) * 0.32) : 0.2

  // Paths are stored as [angle, radius] pairs until the final conversion.
  const paths = []
  const meta = []
  for (let id = 0; id < n; id++) {
    paths.push([[0, radiusOfSlot(id)]])
    meta.push({ startSlot: id, endSlot: id, marks: [] })
  }

  const strandAt = Array.from({ length: n }, (_, id) => id)
  const rawCrossings = []

  tokens.forEach((tok, k) => {
    const a = tok.index - 1
    const b = a + 1
    const idA = strandAt[a]
    const idB = strandAt[b]
    const overId = tok.sign > 0 ? idA : idB
    const underId = tok.sign > 0 ? idB : idA
    const theta = angleOfGenerator(k)

    for (let slot = 0; slot < n; slot++) {
      const id = strandAt[slot]
      const path = paths[id]
      if (slot === a || slot === b) {
        const newSlot = slot === a ? b : a
        path.push([theta - halfWindow, radiusOfSlot(slot)])
        const midIndex = path.length
        path.push([theta, (radiusOfSlot(a) + radiusOfSlot(b)) / 2])
        path.push([theta + halfWindow, radiusOfSlot(newSlot)])
        meta[id].marks.push({ k, pointIndex: midIndex, over: id === overId })
      } else {
        path.push([theta + halfWindow, radiusOfSlot(slot)])
      }
    }

    ;[strandAt[a], strandAt[b]] = [strandAt[b], strandAt[a]]
    rawCrossings.push({
      theta,
      r: (radiusOfSlot(a) + radiusOfSlot(b)) / 2,
      sign: tok.sign,
    })
  })

  for (let slot = 0; slot < n; slot++) {
    const id = strandAt[slot]
    paths[id].push([TAU, radiusOfSlot(slot)])
    meta[id].endSlot = slot
  }

  const subdivide = (path, marks, factor = 3) => {
    const out = []
    for (let i = 0; i < path.length - 1; i++) {
      for (let s = 0; s < factor; s++) {
        const t = s / factor
        out.push([
          path[i][0] + (path[i + 1][0] - path[i][0]) * t,
          path[i][1] + (path[i + 1][1] - path[i][1]) * t,
        ])
      }
    }
    out.push(path.at(-1))
    return {
      points: out,
      marks: marks.map((mark) => ({ ...mark, pointIndex: mark.pointIndex * factor })),
    }
  }

  const components = []
  const crossingEndpoints = new Map()
  const visited = new Set()

  for (let start = 0; start < n; start++) {
    if (visited.has(start)) continue
    const polar = []
    const marks = []
    let current = start
    do {
      visited.add(current)
      const { points, marks: localMarks } = subdivide(paths[current], meta[current].marks)
      const offset = polar.length
      polar.push(...(offset === 0 ? points : points.slice(1)))
      for (const mark of localMarks) {
        marks.push({ k: mark.k, pointIndex: offset + mark.pointIndex, over: mark.over })
      }
      current = meta[current].endSlot
    } while (current !== start && !visited.has(current))

    // The last polar point sits at angle 2π, the same place as angle 0. Drop it
    // so the loop closes through a normal segment instead of a zero-length one.
    if (polar.length > 2 && Math.abs(polar.at(-1)[0] - TAU) < 1e-9) polar.pop()

    const points = polar.map(([theta, r]) => [r * Math.cos(theta), r * Math.sin(theta)])
    const comp = components.length
    components.push({ points })
    const arcs = arcLengths(points, true)
    for (const mark of marks) {
      const entry = crossingEndpoints.get(mark.k) ?? {}
      const key = mark.over ? 'over' : 'under'
      entry[key] = { comp, arc: arcs[mark.pointIndex] ?? 0, pointIndex: mark.pointIndex }
      crossingEndpoints.set(mark.k, entry)
    }
  }

  const crossings = rawCrossings.map((c, k) => {
    const endpoints = crossingEndpoints.get(k) ?? {}
    return {
      x: c.r * Math.cos(c.theta),
      y: c.r * Math.sin(c.theta),
      sign: c.sign,
      over: endpoints.over ?? { comp: 0, arc: 0, pointIndex: 0 },
      under: endpoints.under ?? { comp: 0, arc: 0, pointIndex: 0 },
    }
  })

  return {
    name,
    source: 'braid',
    braid: tokensToText(tokens),
    strands: n,
    crossingsCount: m,
    components,
    crossings,
  }
}
