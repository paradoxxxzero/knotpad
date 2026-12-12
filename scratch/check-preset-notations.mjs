// Sanity-check presetNotations across the library's shapes. Run:
//   node scratch/check-preset-notations.mjs
import { presets } from "../src/core/library.js";
import { presetNotations } from "../src/core/presetNotations.js";

const byName = (n) => presets.find((p) => p.name === n);
const samples = [
  byName("Trefoil"), // curated knot, braid only
  byName("Left trefoil"), // curated, negative word
  byName("Stabilized trefoil"), // curated, bridge fails
  byName("Four-strand tangle"), // curated unlink-in-disguise
  byName("T(2,13) torus knot"), // curated, 13 crossings
  byName("T(2,4) torus link"), // curated link
  byName("Triple twist"), // curated 3-component link
  byName("3₁"), // katlas with conway
  byName("0₁"), // unknot: nothing stored
  byName("T(4,3)"), // torus table
  byName("L2a1"), // thistlethwaite link
];
for (const p of samples) {
  if (!p) {
    console.log("MISSING sample");
    continue;
  }
  const t0 = performance.now();
  const forms = presetNotations(p);
  const ms = performance.now() - t0;
  console.log(
    `\n${p.name} [${p.group}] — ${ms.toFixed(1)}ms`,
    Object.fromEntries(
      Object.entries(forms).map(([k, v]) => [k, v.slice(0, 60)]),
    ),
  );
}

// Coverage stats over the whole library, timed in chunks.
const t0 = performance.now();
let withG = 0,
  withB = 0,
  withPD = 0,
  withDT = 0,
  withC = 0;
for (const p of presets) {
  const f = presetNotations(p);
  if (f.gauss) withG++;
  if (f.braid) withB++;
  if (f.pd) withPD++;
  if (f.dt) withDT++;
  if (f.conway) withC++;
}
console.log(
  `\nall ${presets.length} presets in ${(performance.now() - t0).toFixed(0)}ms:`,
  { gauss: withG, braid: withB, pd: withPD, dt: withDT, conway: withC },
);