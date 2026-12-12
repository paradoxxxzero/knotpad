import { arcLengths, resampleClosed, smoothClosed } from "./geometry.js";

const TAU = Math.PI * 2;

const fract = (v) => v - Math.floor(v);
// Deterministic phase per harmonic, so the string's character stays stable
// across reloads and parameter changes.
const modePhase = (m) => fract(Math.sin(m * 91.7) * 47453.7) * TAU;

// Vibrating-string wobble: superposition of integer harmonics along the
// closed curve. Integer mode numbers make every term 2π-periodic in theta,
// so the pattern is seamless where the curve closes. waveScale slides a
// gaussian window across the mode spectrum (0 -> fundamental sway, 2 ->
// fine ripples); each mode mixes a standing and a traveling wave whose
// frequency grows with the mode number, like a real string.
const MODE_COUNT = 7;
const modeWeight = (m, center) => Math.exp(-0.5 * ((m - center) / 1.1) ** 2);

/**
 * Turn a planar diagram into 3D closed curves: over-strands rise, under-strands
 * dip, with a smooth Gaussian falloff along the curve. This is the visual
 * meaning of the crossing data.
 *
 * The animation is a string-like wobble (see modeWeight above). The caller
 * integrates the phase (speed baked in), so changing parameters
 * mid-animation never snaps the curve.
 *
 * @param {object} diagram
 * @param {{height?: number, time?: number, waveScale?: number, animChaos?: number,
 *   sampleStep?: number, liftSharp?: number, smooth?: number}} options
 *   time: integrated animation phase (0 = frozen)
 *   waveScale: harmonic focus (0 = whole-string sway, 2 = fine ripples)
 *   animChaos: wobble amplitude
 *   sampleStep: arc-length spacing of the resampled curve (smaller = denser)
 *   liftSharp: lift corner style (0 = sharp, near-vertical rise at the
 *     crossing, 1 = slow well-rounded swell; 0.5 = the classic tube)
 *   smooth: extra Laplacian passes beyond the default six; 0 leaves the
 *     classic curve, higher values round the strands further but narrow the
 *     gap where strands cross.
 * @returns {number[][][]} one array of [x,y,z] points per component
 */
export function diagramToCurves(
  diagram,
  {
    height = 0.45,
    time = 0,
    waveScale = 1,
    animChaos = 0,
    sampleStep = 0.1,
    liftSharp = 0.5,
    smooth = 0,
  } = {},
) {
  // Multiplicative so the default reproduces the classic width exactly.
  const width = 0.46 * (0.1 + 1.8 * liftSharp);
  const curves = [];

  for (let comp = 0; comp < diagram.components.length; comp++) {
    const raw = diagram.components[comp].points;
    if (raw.length < 3) continue;
    // Drawings carry the exact curve the 2D panel renders, and their endpoint
    // arcs are measured on it; braids use their (already dense) samples.
    const base = diagram.components[comp].display ?? raw;
    const flat = resampleClosed(base, sampleStep);
    const arcs = arcLengths(flat, true);
    const total = arcs.at(-1);
    const relevant = diagram.crossings.filter(
      (c) => c.over.comp === comp || c.under.comp === comp,
    );

    const curve = flat.map(([x, y], i) => {
      const arc = arcs[i];
      let z = 0;
      for (const crossing of relevant) {
        for (const [role, sign] of [
          ["over", 1],
          ["under", -1],
        ]) {
          const endpoint = crossing[role];
          if (endpoint.comp !== comp) continue;
          const rawDist = Math.abs(arc - endpoint.arc);
          const d = Math.min(rawDist, total - rawDist);
          const influence = Math.exp(-0.5 * (d / width) ** 2);
          z += sign * height * influence;
        }
      }

      // Animated non-uniform lift: standing + traveling string modes.
      if (animChaos > 0) {
        const theta = (arc / total) * TAU;
        const center = 1 + waveScale * 2.5;
        let wobble = 0;
        let weightSum = 0;
        for (let m = 1; m <= MODE_COUNT; m++) {
          const w = modeWeight(m, center);
          if (w < 0.01) continue;
          const phase = m * theta + modePhase(m);
          const omega = m * 1.9 * time;
          wobble +=
            w *
            (0.65 * Math.sin(phase) * Math.cos(omega) +
              0.35 * Math.sin(phase - omega));
          weightSum += w;
        }
        z += (wobble / (weightSum || 1)) * animChaos * height;
      }

      return [x, y, z];
    });

    curves.push(smoothClosed(curve, 0.35, 6 + Math.max(0, Math.round(smooth))));
  }

  // Center and scale everything into a comfortable viewing volume.
  const all = curves.flat();
  if (!all.length) return curves;
  const mins = [Infinity, Infinity, Infinity];
  const maxs = [-Infinity, -Infinity, -Infinity];
  for (const p of all) {
    for (let d = 0; d < 3; d++) {
      mins[d] = Math.min(mins[d], p[d]);
      maxs[d] = Math.max(maxs[d], p[d]);
    }
  }
  const center = mins.map((m, d) => (m + maxs[d]) / 2);
  const extent = Math.max(...maxs.map((m, d) => m - mins[d]), 0.001);
  const scale = 3.4 / extent;
  return curves.map((curve) =>
    curve.map((p) => p.map((v, d) => (v - center[d]) * scale)),
  );
}
