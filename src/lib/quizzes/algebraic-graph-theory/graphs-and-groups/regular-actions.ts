import type { QuizQuestion } from '../../types';

export const regularActionsQuiz = [
  [
    "A regular action has how many elements mapping a given u to a given v?",
    [
      "0",
      "1",
      "2",
      "|G|"
    ],
    1,
    "Existence and uniqueness define regularity."
  ],
  [
    "What is the stabiliser in a regular action?",
    [
      "The entire group",
      "The identity subgroup",
      "A subgroup of order two",
      "Always cyclic of order n"
    ],
    1,
    "Only the identity can fix a point."
  ],
  [
    "A transitive group of order 24 acts on 8 points. Stabiliser order?",
    [
      "2",
      "3",
      "4",
      "8"
    ],
    1,
    "Orbit–stabiliser gives 24/8 = 3."
  ],
  [
    "Which assumption lets hg become gh in the Abelian regularity proof?",
    [
      "Finiteness",
      "Commutativity",
      "Transitivity",
      "Faithfulness"
    ],
    1,
    "Abelian means elements commute."
  ],
  [
    "What does faithfulness guarantee?",
    [
      "All actions are transitive",
      "Only identity fixes every point",
      "All groups are cyclic",
      "Every stabiliser is nontrivial"
    ],
    1,
    "A faithful action has trivial kernel."
  ],
  [
    "Every transitive Abelian permutation group is what?",
    [
      "Regular",
      "Nonregular",
      "Symmetric",
      "Trivial"
    ],
    0,
    "A point stabiliser fixes all points by commutativity."
  ],
  [
    "Which family acts transitively but nonregularly for n ≥ 3?",
    [
      "Zₙ by translations",
      "Sₙ on n points",
      "Any group on itself by translations",
      "The trivial group on one point"
    ],
    1,
    "A transposition of two other points fixes the chosen point."
  ],
  [
    "What is the point stabiliser order in the natural action of S₅?",
    [
      "5",
      "10",
      "24",
      "120"
    ],
    2,
    "The other four points can be permuted freely."
  ],
  [
    "Can a non-Abelian group act regularly?",
    [
      "Yes",
      "No"
    ],
    0,
    "Every group acts regularly on itself by translations."
  ],
  [
    "What characterises Cayley graphs among nonempty graphs?",
    [
      "A regular subgroup of automorphisms",
      "Any nontrivial automorphism",
      "Prime vertex count only",
      "All vertices have even degree"
    ],
    0,
    "Regular action identifies vertices with group elements."
  ]
] satisfies QuizQuestion[];
