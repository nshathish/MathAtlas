import type { QuizQuestion } from '../../types';

export const cayleyDiameterQuiz = [
  [
    "Distance from the identity in a connected Cayley graph is what?",
    [
      "Number of group elements",
      "Minimum generator word length",
      "Maximum element order",
      "Size of a coset"
    ],
    1,
    "A walk corresponds to a product of connection elements."
  ],
  [
    "What is the general radius-two bound for degree d?",
    [
      "1+d",
      "1+d²",
      "2d",
      "d²/2"
    ],
    1,
    "Count one starting vertex, d neighbours and d(d−1) second neighbours."
  ],
  [
    "Why count unordered pairs of distinct generators in an Abelian group?",
    [
      "ab = ba",
      "a = b always",
      "All squares are identity",
      "All generators have prime order"
    ],
    0,
    "Commutativity makes the two orders give the same product."
  ],
  [
    "How many unordered pairs of distinct connection elements exist?",
    [
      "d",
      "d²",
      "d(d−1)/2",
      "d+1"
    ],
    2,
    "Choose two distinct elements without order."
  ],
  [
    "If t connection elements are involutions, how many distinct inverse pairs remain?",
    [
      "d−t",
      "(d−t)/2",
      "d/2+t",
      "t/2"
    ],
    1,
    "Non-involutions pair with their different inverses."
  ],
  [
    "How many square candidates give the identity?",
    [
      "0 always",
      "d always",
      "t",
      "d−t"
    ],
    2,
    "Exactly the involutions square to identity."
  ],
  [
    "What is the Abelian diameter-two bound for d = 4?",
    [
      "9",
      "13",
      "17",
      "21"
    ],
    1,
    "1 + 4 + 16/2 = 13."
  ],
  [
    "What is the sharper bound for d = 5, t = 1?",
    [
      "15",
      "17",
      "18",
      "19"
    ],
    2,
    "1 + 5 + (25−1)/2 = 18."
  ],
  [
    "What is the diameter of a cycle on 9 vertices?",
    [
      "3",
      "4",
      "5",
      "9"
    ],
    1,
    "The farthest point is floor(9/2) steps away."
  ],
  [
    "Does meeting the numerical upper bound guarantee diameter two?",
    [
      "Yes",
      "No"
    ],
    1,
    "The bound is necessary; actual connectivity and distances still need checking."
  ]
] satisfies QuizQuestion[];
