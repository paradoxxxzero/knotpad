// Curated starting points. Everything is a braid word so presets feed the
// same pipeline as the live input.

const repeat = (token, count) => Array(count).fill(token).join(' ')

const torusKnot = (q) => ({
  name: `T(2,${q}) torus knot`,
  notation: q === 3 ? '3₁' : q === 5 ? '5₁' : q === 7 ? '7₁' : '',
  braid: repeat('1', q),
  group: 'Torus knots',
  note: `Closure of ${q} positive twists — ${q} crossings.`,
})

const torusLink = (q) => ({
  name: `T(2,${q}) torus link`,
  notation: q === 2 ? '2²₁' : '',
  braid: repeat('1', q),
  group: 'Torus links',
  note: `Two linked components with ${q} crossings.`,
})

export const presets = [
  { name: 'Unknot', notation: '0₁', braid: '', group: 'Basics', note: 'The simplest knot — no crossings.' },
  { name: 'Trefoil', notation: '3₁', braid: '1 1 1', group: 'Basics', note: 'The smallest nontrivial knot.' },
  { name: 'Figure-eight', notation: '4₁', braid: '1 -2 1 -2', group: 'Basics', note: 'The simplest alternating knot.' },
  { name: 'Cinquefoil', notation: '5₁', braid: '1 1 1 1 1', group: 'Basics', note: 'A five-crossing torus knot.' },

  torusKnot(7),
  torusKnot(9),
  torusKnot(11),
  torusKnot(13),

  torusLink(2),
  torusLink(4),
  torusLink(6),
  torusLink(8),
  torusLink(10),

  {
    name: 'Six-crossing weave',
    notation: '',
    braid: '1 -2 1 -2 -2 1',
    group: 'Three-strand knots',
    note: 'A six-crossing knot from a three-strand braid.',
  },
  {
    name: 'Mixed six',
    notation: '',
    braid: '1 1 2 -1 -2 2',
    group: 'Three-strand knots',
    note: 'A different three-strand closure with mixed signs.',
  },
  {
    name: 'Twisted six',
    notation: '',
    braid: '1 -2 -2 1 -2 1',
    group: 'Three-strand knots',
    note: 'Repeated inverse crossings on the second generator.',
  },
  {
    name: 'Eight-crossing weave',
    notation: '',
    braid: '1 -2 1 -2 1 -2 1 -2',
    group: 'Three-strand knots',
    note: 'An alternating three-strand braid closure.',
  },
  {
    name: 'Triple twist',
    notation: '',
    braid: '1 2 -1 2 -1 2',
    group: 'Three-strand links',
    note: 'A three-component link with six crossings.',
  },
  {
    name: 'Inverse triple twist',
    notation: '',
    braid: '-1 2 -1 2 -1 2',
    group: 'Three-strand links',
    note: 'The mirrored version of the triple twist.',
  },
  {
    name: 'Double clasp',
    notation: '',
    braid: '1 1 -2 -2 1 1 -2 -2',
    group: 'Three-strand links',
    note: 'Three components with paired twist regions.',
  },
  {
    name: 'Four-strand mix',
    notation: '',
    braid: '1 2 3 -1 -2 -3',
    group: 'Four-strand braids',
    note: 'A two-component link on four strands.',
  },
  {
    name: 'Four-strand weave',
    notation: '',
    braid: '1 -2 3 -1 2 -3',
    group: 'Four-strand braids',
    note: 'Alternating crossings across three generators.',
  },
  {
    name: 'Four-strand ripple',
    notation: '',
    braid: '1 2 -3 1 -2 3',
    group: 'Four-strand braids',
    note: 'A compact four-strand closure to explore.',
  },
  {
    name: 'Long four-strand weave',
    notation: '',
    braid: '1 -2 1 -3 2 -1 3 -2',
    group: 'Four-strand braids',
    note: 'Eight crossings spread over three generators.',
  },
  {
    name: 'Four-strand cascade',
    notation: '',
    braid: '1 1 2 2 3 3',
    group: 'Four-strand braids',
    note: 'Four linked components.',
  },
  {
    name: 'Four-strand tangle',
    notation: '',
    braid: '1 -2 -2 1 3 -1 -3 2',
    group: 'Four-strand braids',
    note: 'A two-component tangle with eight crossings.',
  },
]

export const groups = [...new Set(presets.map((p) => p.group))]
