import type { QuizQuestion } from '../../types';

export const hypercubesQuiz = [
  [
    "How many vertices does Q₄ have?",
    [
      "4",
      "8",
      "16",
      "32"
    ],
    2,
    "There are two choices for each of four bits."
  ],
  [
    "How many edges does Q₄ have?",
    [
      "16",
      "24",
      "32",
      "64"
    ],
    2,
    "The handshaking lemma gives 4 × 16 / 2 = 32."
  ],
  [
    "Which string is adjacent to 0101?",
    [
      "1101",
      "1010",
      "0010",
      "0101"
    ],
    0,
    "Only the first bit changes."
  ],
  [
    "What is the diameter of Q₇?",
    [
      "6",
      "7",
      "14",
      "128"
    ],
    1,
    "Opposite strings differ in all seven positions."
  ],
  [
    "Why is a hypercube bipartite?",
    [
      "Every degree is even",
      "Parity of Hamming weight changes along each edge",
      "It has only two vertices",
      "All vertices have odd weight"
    ],
    1,
    "Even and odd weights are the two independent sets."
  ],
  [
    "What does a Hamiltonian cycle visit exactly once before returning?",
    [
      "Every edge",
      "Every vertex",
      "Every face",
      "Every component"
    ],
    1,
    "Hamiltonian cycles are about vertices, not edges."
  ],
  [
    "What is the smallest Hamiltonian hypercube?",
    [
      "Q₁",
      "Q₂",
      "Q₃",
      "Q₄"
    ],
    1,
    "Q₂ is a square; Q₁ has no cycle."
  ],
  [
    "How many copies of Qₖ occur when Qₖ₊₁ is split by its first bit?",
    [
      "1",
      "2",
      "k",
      "2k"
    ],
    1,
    "One copy begins with 0, the other with 1."
  ],
  [
    "How many matching edges join those copies?",
    [
      "k",
      "2k",
      "2ᵏ",
      "2ᵏ⁺¹"
    ],
    2,
    "Each suffix gives one matching edge."
  ],
  [
    "What property makes a cyclic Gray code a Hamiltonian cycle?",
    [
      "Every step flips one bit and all strings occur once",
      "All bits flip at every step",
      "It repeats every edge",
      "It omits the zero string"
    ],
    0,
    "The adjacency and vertex coverage conditions are both satisfied."
  ]
] satisfies QuizQuestion[];
