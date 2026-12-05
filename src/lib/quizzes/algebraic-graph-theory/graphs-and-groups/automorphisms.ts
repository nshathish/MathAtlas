import type { QuizQuestion } from '../../types';

export const automorphismsQuiz = [
  [
    "What is a graph automorphism?",
    [
      "An arbitrary vertex map",
      "A graph isomorphism to itself",
      "An edge deletion",
      "A change of vertex degree"
    ],
    1,
    "It is a bijection preserving adjacency in both directions."
  ],
  [
    "Which is necessarily preserved by an automorphism?",
    [
      "Drawing coordinates",
      "Vertex degree",
      "Vertex names",
      "Colours assigned arbitrarily"
    ],
    1,
    "Neighbourhoods map bijectively."
  ],
  [
    "How many automorphisms does K₄ have?",
    [
      "4",
      "8",
      "12",
      "24"
    ],
    3,
    "All 4! permutations preserve adjacency."
  ],
  [
    "Which graph is edge-transitive but not vertex-transitive?",
    [
      "K₄",
      "C₅",
      "K₁,₄",
      "K₂"
    ],
    2,
    "The centre cannot be exchanged with a leaf."
  ],
  [
    "What does edge-transitivity without isolated vertices imply?",
    [
      "Always complete",
      "Vertex-transitive or bipartite",
      "Always a tree",
      "Always connected"
    ],
    1,
    "The endpoints of one edge determine at most two vertex orbits."
  ],
  [
    "Why does the proof require no isolated vertices?",
    [
      "To guarantee all vertices occur as edge endpoints",
      "To guarantee prime order",
      "To force commutativity",
      "To guarantee even degree"
    ],
    0,
    "Edge orbits do not cover isolated vertices."
  ],
  [
    "What divides the automorphism group order for a vertex-transitive graph on p vertices?",
    [
      "p−1",
      "p",
      "2p always",
      "p² always"
    ],
    1,
    "Orbit–stabiliser gives |Aut(X)| = p|Aut(X)ᵥ|."
  ],
  [
    "An order-p permutation on p points, p prime, is what?",
    [
      "Identity",
      "A p-cycle",
      "A product of two p-cycles",
      "A transposition for all p"
    ],
    1,
    "Its cycle lengths divide p and it is not the identity."
  ],
  [
    "What follows for every vertex-transitive graph of prime order?",
    [
      "It is complete",
      "It is a Cayley graph",
      "It is bipartite",
      "It is a tree"
    ],
    1,
    "The prime-order automorphism supplies a cyclic regular subgroup."
  ],
  [
    "Does regular vertex degree alone imply vertex-transitivity?",
    [
      "Yes",
      "No"
    ],
    1,
    "A triangle disjoint from a square is 2-regular but not vertex-transitive."
  ]
] satisfies QuizQuestion[];
