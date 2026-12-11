// Starting points: hand-curated classics first, then the imported Rolfsen
// table (src/core/katlas.js), Thistlethwaite link table
// (src/core/thistlethwaite.js) and torus knot table (src/core/torus.js),
// all generated from their RDF dumps by the scripts in scratch/. Everything
// feeds the same live pipeline: braid words parse as braids, table knots and
// links reconstruct from their Gauss codes, and codes the layout engine
// cannot place fall back to their braid word. `details` are property notes
// (invariants, equivalences) shown in the library list and the properties
// overlay — only stated where they can be verified; the table's come
// straight from the database.

import { katlasKnots } from "./katlas.js";
import { thistlethwaiteLinks } from "./thistlethwaite.js";
import { torusKnots } from "./torus.js";

const repeat = (token, count) => Array(count).fill(token).join(" ");

const torusKnot = (q, notation = "", tableNote = "") => ({
  name: `T(2,${q}) torus knot`,
  notation,
  braid: repeat("1", q),
  group: "Torus knots",
  note: `Closure of ${q} positive twists — ${q} crossings.`,
  details: [
    `det ${q} · genus ${(q - 1) / 2} · chiral`,
    `The (2,${q}) torus knot — its determinant equals the crossing number.`,
    ...(tableNote ? [tableNote] : []),
  ],
});

const torusLink = (q) => ({
  name: `T(2,${q}) torus link`,
  notation: q === 2 ? "2²₁" : "",
  braid: repeat("1", q),
  group: "Torus links",
  note: `Two linked components with ${q} crossings.`,
  details: [
    `2 components · linking number ${q / 2}`,
    q === 2
      ? "The Hopf link — the simplest nontrivial link; both components are unknots."
      : `Both components are unknots wound ${q / 2} times around each other.`,
  ],
});

const curatedPresets = [
  {
    name: "Trefoil",
    notation: "3₁",
    braid: "1 1 1",
    group: "Basics",
    note: "The smallest nontrivial knot.",
    details: [
      "det 3 · genus 1 · chiral",
      "The (2,3) torus knot; the smallest possible nontrivial determinant.",
      "Not equivalent to its mirror −3₁: chirality shows up in the signature and the Jones polynomial, even though both have det 3.",
      "Unknotting number 1 · symmetry: reversible",
    ],
  },
  {
    name: "Left trefoil",
    notation: "3₁ mirror",
    braid: "-1 -1 -1",
    group: "Basics",
    note: "The mirror image of the trefoil.",
    details: [
      "det 3 · genus 1 · chiral",
      "Mirror of 3₁ — a different knot (3₁ is chiral) with an identical determinant.",
    ],
  },
  {
    name: "Figure-eight",
    notation: "4₁",
    braid: "1 -2 1 -2",
    group: "Basics",
    note: "The simplest alternating knot.",
    details: [
      "det 5 · genus 1 · amphichiral",
      "The simplest hyperbolic knot; equivalent to its own mirror.",
      "Alexander polynomial −t + 3 − t⁻¹, so det = |Δ(−1)| = 5.",
      "Unknotting number 1 · hyperbolic volume 2.0299",
    ],
  },
  {
    name: "Figure-eight mirror",
    notation: "4₁",
    braid: "-1 2 -1 2",
    group: "Basics",
    note: "Every crossing of 4₁ reversed.",
    details: [
      "The same knot as 4₁",
      "4₁ is amphichiral: reversing every crossing gives an equivalent diagram — det 5 either way.",
    ],
  },
  {
    name: "Cinquefoil",
    notation: "5₁",
    braid: "1 1 1 1 1",
    group: "Basics",
    note: "A five-crossing torus knot.",
    details: [
      "det 5 · genus 2 · chiral",
      "The (2,5) torus knot; genus (2−1)(5−1)/2 = 2.",
      "Unknotting number 2 · symmetry: reversible",
    ],
  },

  torusKnot(7, "7₁", "Unknotting number 3 · symmetry: reversible"),
  torusKnot(9, "9₁", "Unknotting number 4 · symmetry: reversible"),
  torusKnot(11, "11a₃₆₇"),
  torusKnot(13),

  torusLink(2),
  torusLink(4),
  torusLink(6),
  torusLink(8),
  torusLink(10),

  {
    name: "Bubbled trefoil",
    notation: "3₁",
    braid: "1 1 1 1 -1",
    group: "Equivalences",
    note: "The trefoil with a Reidemeister II bubble.",
    details: [
      "Same knot as 3₁ — det 3",
      "σ₁σ₁σ₁σ₁σ₁⁻¹ = σ₁³ in the braid group, so the closure is unchanged.",
      "The 5-crossing diagram is non-minimal and non-alternating, so the live determinant is suppressed.",
    ],
  },
  {
    name: "Stabilized trefoil",
    notation: "3₁",
    braid: "1 1 1 2",
    group: "Equivalences",
    note: "A nugatory crossing added by Markov stabilization.",
    details: [
      "Same knot as 3₁ — det 3, genus 1",
      "The extra σ₂ loop crosses no other strand: destabilization removes it.",
    ],
  },
  {
    name: "Conjugated figure-eight",
    notation: "4₁",
    braid: "1 1 -2 1 -2 -1",
    group: "Equivalences",
    note: "σ₁(σ₁σ₂⁻¹σ₁σ₂⁻¹)σ₁⁻¹ — the 4₁ braid conjugated.",
    details: [
      "Same knot as 4₁ — det 5",
      "Conjugate braid words have isotopic closures.",
      "A non-minimal 6-crossing diagram of a 4-crossing knot.",
    ],
  },
  {
    name: "Bubbled Hopf link",
    notation: "2²₁",
    braid: "1 -1 1 1",
    group: "Equivalences",
    note: "The Hopf link with a Reidemeister II bubble.",
    details: [
      "Same link as the Hopf link — linking number 1",
      "σ₁σ₁⁻¹σ₁σ₁ = σ₁² in the braid group.",
    ],
  },
  {
    name: "Hidden unknot",
    notation: "0₁",
    braid: "1 1 2 -1 -2 2",
    group: "Equivalences",
    note: "A six-crossing braid that is secretly the unknot.",
    details: [
      "Same knot as 0₁",
      "σ₂⁻¹σ₂ cancels, and cyclically rotating the closure leaves σ₁σ₂ — a two-crossing diagram of the unknot.",
      "That diagram has 3 Seifert circles and 2 crossings: its Seifert surface has Euler characteristic 1, a disk — so the knot bounds one.",
    ],
  },

  {
    name: "Six-crossing weave",
    notation: "6₃",
    braid: "1 -2 1 -2 -2 1",
    group: "Three-strand knots",
    note: "A six-crossing knot from a three-strand braid.",
    details: [
      "1 component · alternating · det 13",
      'det 13 is unique to 6₃ among six-crossing knots — "Twisted six" is a second diagram of the same knot.',
      "Unknotting number 1 · hyperbolic volume 5.693 · symmetry: fully amphichiral",
    ],
  },
  {
    name: "Twisted six",
    notation: "6₃",
    braid: "1 -2 -2 1 -2 1",
    group: "Three-strand knots",
    note: "Repeated inverse crossings on the second generator.",
    details: [
      "1 component · alternating · det 13",
      'Same knot as "Six-crossing weave" — a different 6-crossing diagram of 6₃.',
    ],
  },
  {
    name: "Eight-crossing weave",
    notation: "8₁₈",
    braid: "1 -2 1 -2 1 -2 1 -2",
    group: "Three-strand knots",
    note: "An alternating three-strand braid closure.",
    details: [
      "1 component · alternating · det 45",
      "det 45 is unique to 8₁₈ among eight-crossing knots — an amphichiral knot with signature 0.",
      "Unknotting number 2 · hyperbolic volume 12.351",
    ],
  },
  {
    name: "Triple twist",
    notation: "",
    braid: "1 2 -1 2 -1 2",
    group: "Three-strand links",
    note: "A three-component link with six crossings.",
    details: ["3 components · linking numbers 1, 0, 0"],
  },
  {
    name: "Inverse triple twist",
    notation: "",
    braid: "-1 2 -1 2 -1 2",
    group: "Three-strand links",
    note: "The mirrored version of the triple twist.",
    details: ["3 components · all linking numbers 0"],
  },
  {
    name: "Double clasp",
    notation: "",
    braid: "1 1 -2 -2 1 1 -2 -2",
    group: "Three-strand links",
    note: "Three components with paired twist regions.",
    details: ["3 components · linking numbers 2, 0, −2"],
  },
  {
    name: "Four-strand weave",
    notation: "",
    braid: "1 2 3 -1 -2 -3",
    group: "Four-strand braids",
    note: "A two-component link on four strands.",
    details: ["2 components · linking number 0"],
  },
  {
    name: "Four-strand ripple",
    notation: "",
    braid: "1 2 -3 1 -2 3",
    group: "Four-strand braids",
    note: "A compact four-strand closure to explore.",
    details: ["2 components · linking number 1"],
  },
  {
    name: "Long four-strand weave",
    notation: "",
    braid: "1 -2 1 -3 2 -1 3 -2",
    group: "Four-strand braids",
    note: "Eight crossings spread over three generators.",
    details: ["2 components · linking number −1"],
  },
  {
    name: "Four-strand cascade",
    notation: "",
    braid: "1 1 2 2 3 3",
    group: "Four-strand braids",
    note: "Four linked components.",
    details: ["4 components · three pairs link once, the rest are unlinked"],
  },
  {
    name: "Four-strand tangle",
    notation: "",
    braid: "1 -2 -2 1 3 -1 -3 2",
    group: "Four-strand braids",
    note: "A two-component tangle with eight crossings that is secretly the unlink.",
    details: [
      "2 components · linking number 0",
      "σ₃σ₁⁻¹σ₃⁻¹ = σ₁⁻¹ because σ₁ and σ₃ commute, collapsing the word to σ₁σ₂⁻¹.",
      "The reduced closure is an unknot on the outer three strands beside an idle inner strand — the two-component unlink.",
    ],
  },
];

// The imported table: one preset per Rolfsen-table knot, folded into
// sections by crossing number. Gauss codes drive the reconstruction; the
// braid word is the fallback for codes the layout engine cannot place yet,
// and for the unknot (the database carries no code for it).

// Quoted invariants keep their mathematical minus sign: −3, not -3.
const signed = (n) => (n < 0 ? `−${-n}` : `${n}`);

const katlasPresets = katlasKnots.map((k) => {
  const details = [
    `det ${k.det} · signature ${signed(k.signature)} · genus ${k.genus}`,
  ];
  if (k.conway) details.push(`Conway ${k.conway}`);
  // Codes the layout engine cannot place fall back to the braid word; the
  // unknot carries no code at all and draws as a plain circle.
  if (!k.gauss && k.braid !== "")
    details.push(
      "Drawn from its braid word — no planar layout of its Gauss code yet.",
    );
  if (k.id === "0_1")
    details.push(
      "Bounds an embedded disk — anything isotopic to a round circle is this knot.",
    );
  return {
    id: k.id,
    name: k.name,
    notation: "",
    group: `${k.crossings} crossings`,
    katlas: true,
    gauss: k.gauss,
    braid: k.braid,
    note: k.id === "0_1" ? "The simplest knot — no crossings." : "",
    details,
  };
});

export const katlasNote =
  "The Rolfsen table up to ten crossings, from the Katlas database — diagrams reconstructed live from the Gauss codes, invariants quoted from the table.";

export const thistlethwaiteNote =
  "The Thistlethwaite link table up to eleven crossings — diagrams reconstructed live from the Gauss codes; component counts and linking numbers come from the reconstructions.";

export const torusNote =
  "The torus knot table T(p, q) up to 36 crossings — diagrams reconstructed live from the Gauss codes; invariants quoted from the table, genus (p−1)(q−1)/2 from the torus-knot formula.";

// The torus table folds into the same crossing-number sections as the
// other tables. The four T(p, 2) rows are the Rolfsen table's 3₁, 5₁, 7₁
// and 9₁ — the same minimal diagrams already shown in those sections — so
// they are left out; T(11, 2) and T(13, 2) stay, since the Rolfsen table
// stops at ten crossings.
const rolfsenDupes = new Set(["T(3,2)", "T(5,2)", "T(7,2)", "T(9,2)"]);

// T(4,3) and T(5,3) are the Rolfsen table's 8₁₉ and 10₁₂₄: the two RDFs
// give them identical Alexander and Jones polynomials, determinant,
// signature, genus and unknotting number, but different diagrams — their
// Gauss codes are not related by renumbering, rotation, reversal or
// mirror. The rows stay, flagged with the cross-reference.
const rolfsenSameKnot = { "T(4,3)": "8₁₉", "T(5,3)": "10₁₂₄" };

const torusPresets = torusKnots
  .filter((r) => !rolfsenDupes.has(r.id))
  .map((r) => {
    const details = [
      `det ${r.det} · signature ${signed(r.signature)} · genus ${((r.p - 1) * (r.q - 1)) / 2}`,
    ];
    if (r.unknotting !== null)
      details.push(`Unknotting number ${r.unknotting}`);
    if (rolfsenSameKnot[r.id])
      details.push(
        `Same knot as ${rolfsenSameKnot[r.id]} in the Rolfsen table — a different diagram of it.`,
      );
    return {
      id: r.id,
      name: r.id,
      notation: "",
      group: `${r.crossings} crossings`,
      torus: true,
      gauss: r.gauss,
      braid: r.braid,
      note: "",
      details,
    };
  });

// The link table folds into the same crossing-number sections as the knots,
// in a visually separated subsection. The details line quotes the component
// count, the table's alternating letter (verified at generation time against
// the code's over/under pattern) and the pairwise linking numbers of the
// reconstructed diagram — the same values the properties overlay computes
// live.
const linkPresets = thistlethwaiteLinks.map((l) => ({
  id: l.id,
  name: l.id,
  notation: "",
  group: `${l.crossings} crossings`,
  link: true,
  gauss: l.gauss,
  braid: "",
  note: "",
  details: [
    `${l.components} components · ${
      l.alternating ? "alternating" : "non-alternating"
    } · linking ${l.linkings.length === 1 ? "number" : "numbers"} ${l.linkings
      .map(signed)
      .join(", ")}`,
  ],
}));

// Section order: the curated groups keep their hand-set order, then the
// crossing-number sections run numerically. Within a section the table
// knots come first — Rolfsen, then torus — and the links below them; the
// sort is stable, so the array order decides.
const curatedGroups = [...new Set(curatedPresets.map((p) => p.group))];
const crossingSections = [
  ...new Set(
    [...katlasPresets, ...torusPresets, ...linkPresets].map((p) => p.group),
  ),
]
  .map((g) => Number(g.split(" ")[0]))
  .sort((a, b) => a - b)
  .map((c) => `${c} crossings`);
const sectionRank = new Map();
[...curatedGroups, ...crossingSections].forEach((g, i) =>
  sectionRank.set(g, i),
);

export const presets = [
  ...curatedPresets,
  ...katlasPresets,
  ...torusPresets,
  ...linkPresets,
].sort((a, b) => sectionRank.get(a.group) - sectionRank.get(b.group));
export const groups = [...new Set(presets.map((p) => p.group))];
