import { arcLengths, catmullRomClosed, resampleClosed, smoothClosed } from './geometry.js'

/**
 * Turn a planar diagram into 3D closed curves: over-strands rise, under-strands
 * dip, with a smooth Gaussian falloff along the curve. This is the visual
 * meaning of the crossing data.
 *
 * @param {object} diagram
 * @param {{height?: number}} options
 * @returns {number[][][]} one array of [x,y,z] points per component
 */
export function diagramToCurves(diagram, { height = 0.45 } = {}) {
  const width = 0.46
  const curves = []

  for (let comp = 0; comp < diagram.components.length; comp++) {
    const raw = diagram.components[comp].points
    if (raw.length < 3) continue
    const smoothed = smoothClosed(catmullRomClosed(raw, 2), 0.12, 1)
    const flat = resampleClosed(smoothed, 0.12)
    const arcs = arcLengths(flat, true)
    const total = arcs.at(-1)
    const relevant = diagram.crossings.filter(
      (c) => c.over.comp === comp || c.under.comp === comp
    )

    const curve = flat.map(([x, y], i) => {
      const arc = arcs[i]
      let z = 0
      for (const crossing of relevant) {
        for (const [role, sign] of [['over', 1], ['under', -1]]) {
          const endpoint = crossing[role]
          if (endpoint.comp !== comp) continue
          const rawDist = Math.abs(arc - endpoint.arc)
          const d = Math.min(rawDist, total - rawDist)
          const influence = Math.exp(-0.5 * (d / width) ** 2)
          z += sign * height * influence
        }
      }
      return [x, y, z]
    })

    curves.push(catmullRomClosed(curve, 3))
  }

  // Center and scale everything into a comfortable viewing volume.
  const all = curves.flat()
  if (!all.length) return curves
  const mins = [Infinity, Infinity, Infinity]
  const maxs = [-Infinity, -Infinity, -Infinity]
  for (const p of all) {
    for (let d = 0; d < 3; d++) {
      mins[d] = Math.min(mins[d], p[d])
      maxs[d] = Math.max(maxs[d], p[d])
    }
  }
  const center = mins.map((m, d) => (m + maxs[d]) / 2)
  const extent = Math.max(...maxs.map((m, d) => m - mins[d]), 0.001)
  const scale = 3.4 / extent
  return curves.map((curve) =>
    curve.map((p) => p.map((v, d) => (v - center[d]) * scale))
  )
}
