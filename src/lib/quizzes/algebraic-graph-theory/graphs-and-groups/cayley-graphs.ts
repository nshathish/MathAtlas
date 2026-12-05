import type { QuizQuestion } from '../../types';

export const cayleyGraphsQuiz = [
  [
    "What are the vertices of X(G;C)?",
    [
      "Elements of C only",
      "Elements of G",
      "Subgroups of G",
      "Cosets only"
    ],
    1,
    "All group elements are vertices."
  ],
  [
    "Why must the identity be excluded from C?",
    [
      "To prevent loops",
      "To make G Abelian",
      "To ensure connectedness",
      "To remove inverses"
    ],
    0,
    "The identity would join each vertex to itself."
  ],
  [
    "Why require C = C⁻¹?",
    [
      "To make all graphs complete",
      "To ensure undirected adjacency",
      "To make the group cyclic",
      "To force prime order"
    ],
    1,
    "A step can be reversed using its inverse."
  ],
  [
    "What is the degree of a Cayley graph?",
    [
      "|G|",
      "|C|",
      "|G|−1 always",
      "2|C|"
    ],
    1,
    "Distinct generators give distinct neighbours."
  ],
  [
    "When is X(G;C) connected?",
    [
      "When G is Abelian",
      "When C generates G",
      "When |C| is even",
      "Always"
    ],
    1,
    "The identity component is the generated subgroup."
  ],
  [
    "How many components does Z₈ with steps ±2 have?",
    [
      "1",
      "2",
      "4",
      "8"
    ],
    1,
    "Even and odd residues form separate cycles."
  ],
  [
    "Which maps always give automorphisms under our adjacency convention?",
    [
      "Left translations",
      "Arbitrary permutations",
      "All right translations",
      "Constant maps"
    ],
    0,
    "Left translations preserve x⁻¹y."
  ],
  [
    "What group underlies the standard Cayley representation of Qₖ?",
    [
      "Zₖ",
      "Sₖ",
      "(Z₂)ᵏ",
      "Z₂"
    ],
    2,
    "Coordinatewise addition modulo two."
  ],
  [
    "Which connection set gives Kₙ on a group of order n?",
    [
      "Empty set",
      "Identity only",
      "All nonidentity elements",
      "A single arbitrary element"
    ],
    2,
    "All distinct group elements are joined."
  ],
  [
    "Which statement is true?",
    [
      "All Cayley graphs are connected",
      "All Cayley graphs are vertex-transitive",
      "All Cayley graphs are complete",
      "All groups are Abelian"
    ],
    1,
    "Left translations act transitively."
  ]
] satisfies QuizQuestion[];
