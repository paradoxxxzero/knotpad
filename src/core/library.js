// Curated starting points. Everything is a braid word so presets feed the
// same pipeline as the live input.

export const presets = [
  { name: 'Unknot', notation: '0₁', braid: '', group: 'Basics', note: 'The simplest knot — no crossings.' },
  { name: 'Trefoil', notation: '3₁', braid: '1 1 1', group: 'Basics', note: 'The smallest nontrivial knot.' },
  { name: 'Figure-eight', notation: '4₁', braid: '1 -2 1 -2', group: 'Basics', note: 'The simplest alternating knot.' },
  { name: 'Cinquefoil', notation: '5₁', braid: '1 1 1 1 1', group: 'Torus knots', note: 'T(2,5) — a five-crossing torus knot.' },
  { name: 'Seven torus', notation: '7₁', braid: '1 1 1 1 1 1 1', group: 'Torus knots', note: 'T(2,7), closure of seven positive twists.' },
  { name: 'Six crossings', notation: '6?', braid: '1 -2 1 -2 -2 1', group: 'More braids', note: 'A six-crossing three-strand braid closure.' },
  { name: 'Mixed six', notation: '6?', braid: '1 1 2 -1 -2 2', group: 'More braids', note: 'A different three-strand closure to compare.' },
  { name: 'Hopf link', notation: '2²₁', braid: '1 1', group: 'Links', note: 'Two linked components — links are supported too.' },
]

export const groups = [...new Set(presets.map((p) => p.group))]
